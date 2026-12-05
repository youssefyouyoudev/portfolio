"""Private, draft-only commercial preparation. No sending, invoice issue, charging or contract signing."""
import argparse,datetime,decimal,hashlib,hmac,json,pathlib,sqlite3,uuid
REPO=pathlib.Path(__file__).resolve().parents[1]
CURRENCIES=('MAD','EUR','USD')
STAGES=('research','inquiry','qualification','discovery','quotation_draft','owner_review','contract_draft','deposit_draft','milestone_review','acceptance_draft','final_invoice_draft','payment_review','receipt_draft','maintenance_draft','closed_review')
def minor(value):
 d=decimal.Decimal(str(value))
 if not d.is_finite() or d<0 or d!=d.quantize(decimal.Decimal('.01')):raise ValueError('Nonnegative amount with at most two decimal places required')
 if d>decimal.Decimal('999999999.99'):raise ValueError('Amount exceeds preparation limit')
 return int(d*100)
def private_path(path):
 p=pathlib.Path(path).resolve()
 if p==REPO or REPO in p.parents:raise ValueError('Client/financial data must stay outside Git')
 p.parent.mkdir(parents=True,exist_ok=True);return p
class Workflow:
 def __init__(self,path):
  self.db=sqlite3.connect(private_path(path));self.db.row_factory=sqlite3.Row;self.db.execute('PRAGMA foreign_keys=ON')
  self.db.executescript('''
  CREATE TABLE IF NOT EXISTS opportunities(id TEXT PRIMARY KEY,crm_lead_id INTEGER,customer_reference TEXT NOT NULL,project TEXT NOT NULL,currency TEXT CHECK(currency IN ('MAD','EUR','USD')),proposed_minor INTEGER NOT NULL CHECK(proposed_minor>=0),stage TEXT NOT NULL DEFAULT 'research',created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS documents(id TEXT PRIMARY KEY,opportunity_id TEXT NOT NULL REFERENCES opportunities(id),kind TEXT NOT NULL,amount_minor INTEGER NOT NULL CHECK(amount_minor>=0),status TEXT NOT NULL CHECK(status='DRAFT'),created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS payment_reviews(id TEXT PRIMARY KEY,opportunity_id TEXT NOT NULL REFERENCES opportunities(id),amount_minor INTEGER NOT NULL CHECK(amount_minor>0),currency TEXT NOT NULL,evidence_reference TEXT NOT NULL UNIQUE,status TEXT NOT NULL CHECK(status='UNVERIFIED'),created_at TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS milestones(id TEXT PRIMARY KEY,opportunity_id TEXT NOT NULL REFERENCES opportunities(id),name TEXT NOT NULL,amount_minor INTEGER NOT NULL CHECK(amount_minor>=0),acceptance_criteria TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'DRAFT');
  CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY,event TEXT NOT NULL,entity_id TEXT NOT NULL,created_at TEXT NOT NULL);
  CREATE TRIGGER IF NOT EXISTS audit_no_update BEFORE UPDATE ON audit BEGIN SELECT RAISE(ABORT,'Append-only audit');END;
  CREATE TRIGGER IF NOT EXISTS audit_no_delete BEFORE DELETE ON audit BEGIN SELECT RAISE(ABORT,'Append-only audit');END;
  CREATE TABLE IF NOT EXISTS references_permissions(id TEXT PRIMARY KEY,client_reference TEXT NOT NULL,project_slug TEXT NOT NULL,delivered_evidence_reference TEXT,original_response_reference TEXT,approved_quote TEXT,identity_scope TEXT,channels_json TEXT NOT NULL DEFAULT '[]',approved_at TEXT,revoked_at TEXT,status TEXT NOT NULL DEFAULT 'NOT_REQUESTED');
  CREATE TABLE IF NOT EXISTS backlinks(id TEXT PRIMARY KEY,source_url TEXT NOT NULL,destination_url TEXT NOT NULL,relevance TEXT NOT NULL,verified_at TEXT,status TEXT NOT NULL,rel TEXT,approval_reference TEXT);
  CREATE TABLE IF NOT EXISTS sandbox_events(event_id TEXT PRIMARY KEY,event_type TEXT NOT NULL,occurred_at TEXT NOT NULL,body_sha256 TEXT NOT NULL);
  ''');self.db.commit()
 def audit(self,event,entity):self.db.execute('INSERT INTO audit(event,entity_id,created_at) VALUES(?,?,?)',(event,entity,datetime.datetime.now(datetime.timezone.utc).isoformat()))
 def opportunity(self,customer,project,currency,amount,crm_lead_id=None):
  if currency not in CURRENCIES:raise ValueError('Currency must be MAD/EUR/USD; no implicit conversion')
  ident='DRAFT-'+uuid.uuid4().hex
  with self.db:
   self.db.execute('INSERT INTO opportunities(id,crm_lead_id,customer_reference,project,currency,proposed_minor,created_at) VALUES(?,?,?,?,?,?,?)',(ident,crm_lead_id,customer,project,currency,minor(amount),datetime.datetime.now(datetime.timezone.utc).isoformat()));self.audit('opportunity_draft_created',ident)
  return ident
 def move(self,ident,stage):
  if stage not in STAGES:raise ValueError('Only review/draft stages are supported; no issued/paid/won state')
  with self.db:
   row=self.db.execute('SELECT stage FROM opportunities WHERE id=?',(ident,)).fetchone()
   if not row:raise ValueError('Unknown opportunity')
   if abs(STAGES.index(stage)-STAGES.index(row['stage']))>1:raise ValueError('Review stages cannot be skipped')
   self.db.execute('UPDATE opportunities SET stage=? WHERE id=?',(stage,ident));self.audit('stage:'+stage,ident)
 def document(self,ident,kind,amount):
  if kind not in ('quotation','proforma','agreement','deposit','final','receipt','acceptance','maintenance'):raise ValueError('Unknown draft type')
  value=minor(amount);row=self.db.execute('SELECT proposed_minor FROM opportunities WHERE id=?',(ident,)).fetchone()
  if not row:raise ValueError('Unknown opportunity')
  if value>row['proposed_minor']:raise ValueError('Draft exceeds proposed scope; revise opportunity first')
  key='DRAFT-'+uuid.uuid4().hex
  with self.db:self.db.execute('INSERT INTO documents VALUES(?,?,?,?,?,?)',(key,ident,kind,value,'DRAFT',datetime.datetime.now(datetime.timezone.utc).isoformat()));self.audit('document_draft:'+kind,key)
  return key
 def payment_review(self,ident,amount,currency,evidence):
  row=self.db.execute('SELECT currency FROM opportunities WHERE id=?',(ident,)).fetchone();value=minor(amount)
  if not row or row['currency']!=currency:raise ValueError('Payment currency must match the offer; no FX inference')
  if not evidence or not value:raise ValueError('Evidence reference and positive amount required')
  key=uuid.uuid4().hex
  with self.db:self.db.execute('INSERT INTO payment_reviews VALUES(?,?,?,?,?,?,?)',(key,ident,value,currency,evidence,'UNVERIFIED',datetime.datetime.now(datetime.timezone.utc).isoformat()));self.audit('payment_record_for_review_only',key)
  return key
 def balance(self,ident):
  row=self.db.execute('SELECT currency,proposed_minor FROM opportunities WHERE id=?',(ident,)).fetchone()
  if not row:raise ValueError('Unknown opportunity')
  reviews=self.db.execute('SELECT COALESCE(SUM(amount_minor),0) FROM payment_reviews WHERE opportunity_id=?',(ident,)).fetchone()[0]
  # Deposit/final draft documents are views of one contract amount, not additional revenue.
  return {'currency':row['currency'],'proposed_scope_minor':row['proposed_minor'],'unverified_payment_reviews_minor':reviews,'verified_received_minor':None,'outstanding_minor':None,'status':'PENDING OWNER VERIFICATION; no payment or receipt certified'}
def turnover(receipts,year,complete=False):
 if year!=2026:raise ValueError('Review the applicable fiscal-year rules before using these CGI2026 thresholds')
 total=0;clients={};missing=[]
 for row in receipts:
  if not row.get('verified') or not row.get('settled_at','').startswith(str(year)+'-'):continue
  if row['currency']=='MAD':amount=minor(row['amount'])
  elif row.get('bank_fx_evidence_reference') and row.get('collected_mad') is not None:amount=minor(row['collected_mad'])
  else:missing.append(row.get('reference','unknown'));continue
  total+=amount;clients[row['client_reference']]=clients.get(row['client_reference'],0)+amount
 warnings=[{'threshold_percent':p,'reason':'services annual ceiling planning alert'} for p in (70,85,95,100) if total>=20000000*p//100]
 return {'year':year,'known_verified_mad_minor':total,'data_complete':bool(complete and not missing),'foreign_receipts_without_bank_fx':missing,'annual_service_ceiling_mad':200000,'same_client_review_mad':80000,'warnings':warnings,'same_client_review':[c for c,a in clients.items() if a>=8000000],'tax_liability_calculated':False,'note':'CGI 2026 articles42bis/42ter/73; adviser must confirm applicability. Incomplete data is not zero turnover.'}
def sandbox_webhook(db,raw,signature,secret,now=None,environment='sandbox'):
 if environment!='sandbox':raise ValueError('Live integration is disabled')
 if len(secret)<16 or len(raw)>1000000:raise ValueError('Protected test secret and bounded payload required')
 now=int(__import__('time').time()) if now is None else now
 parts={}
 for item in signature.split(';'):
  key,_,value=item.partition('=');parts.setdefault(key,[]).append(value)
 timestamp=int(parts.get('ts',['0'])[0])
 if abs(now-timestamp)>5:raise ValueError('Stale webhook')
 digest=hmac.new(secret.encode(),str(timestamp).encode()+b':'+raw,hashlib.sha256).hexdigest()
 if not any(hmac.compare_digest(digest,x) for x in parts.get('h1',[])):raise ValueError('Invalid signature')
 event=json.loads(raw);occurred=event['occurred_at'];parsed=datetime.datetime.fromisoformat(occurred.replace('Z','+00:00'))
 if parsed.tzinfo is None:raise ValueError('Event timestamp must include timezone')
 previous=db.execute('SELECT body_sha256 FROM sandbox_events WHERE event_id=?',(event['event_id'],)).fetchone()
 if previous and previous[0]!=hashlib.sha256(raw).hexdigest():raise ValueError('Conflicting replay payload')
 with db:
  cur=db.execute('INSERT OR IGNORE INTO sandbox_events VALUES(?,?,?,?)',(event['event_id'],event['event_type'],occurred,hashlib.sha256(raw).hexdigest()))
 return {'recorded':cur.rowcount==1,'environment':'sandbox','payment_verified':False,'entitlement_granted':False}
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--database',required=True);p.add_argument('--input',type=pathlib.Path);p.add_argument('--action',choices=['status','create','move','draft','payment-review','balance'],default='status');p.add_argument('--id');p.add_argument('--stage');p.add_argument('--kind');p.add_argument('--amount');p.add_argument('--currency');p.add_argument('--evidence');a=p.parse_args();w=Workflow(a.database)
 if a.input and a.action in ('status','create'):
  d=json.loads(private_path(a.input).read_text(encoding='utf-8'));print(w.opportunity(d['customer_reference'],d['project'],d['currency'],d['proposed_amount'],d.get('crm_lead_id')))
 elif a.action=='create':p.error('--input required')
 elif a.action=='move':w.move(a.id,a.stage);print('Draft review stage recorded')
 elif a.action=='draft':print(w.document(a.id,a.kind,a.amount))
 elif a.action=='payment-review':print(w.payment_review(a.id,a.amount,a.currency,a.evidence))
 elif a.action=='balance':print(json.dumps(w.balance(a.id)))
 else:print(json.dumps({'mode':'DRAFT ONLY','live_payments':False,'invoice_issue':False,'tables':len(w.db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall())}))
if __name__=='__main__':main()
