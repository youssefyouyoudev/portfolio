"""Private sales evidence ledger. Records events; never sends, signs, charges or certifies payment."""
import argparse,datetime,json,pathlib,sqlite3,uuid
REPO=pathlib.Path(__file__).resolve().parents[1]
KINDS=('reply_received','meeting_scheduled','meeting_completed','quotation_draft','quotation_sent','signed_contract_reference','payment_evidence_for_review','do_not_contact','owner_approval_reference')
class Ledger:
 def __init__(self,path):
  p=pathlib.Path(path).resolve()
  if p==REPO or REPO in p.parents:raise ValueError('Use a protected path outside Git')
  p.parent.mkdir(parents=True,exist_ok=True);self.db=sqlite3.connect(p);self.db.execute('PRAGMA foreign_keys=ON')
  self.db.executescript('''CREATE TABLE IF NOT EXISTS sales_dossiers(prospect_id TEXT PRIMARY KEY,crm_lead_id INTEGER,review_status TEXT NOT NULL DEFAULT 'RESEARCH_ONLY');
  CREATE TABLE IF NOT EXISTS sales_evidence(id TEXT PRIMARY KEY,prospect_id TEXT NOT NULL REFERENCES sales_dossiers(prospect_id),kind TEXT NOT NULL,occurred_at TEXT NOT NULL,evidence_reference TEXT NOT NULL UNIQUE,recorded_at TEXT NOT NULL);
  CREATE TRIGGER IF NOT EXISTS sales_evidence_no_update BEFORE UPDATE ON sales_evidence BEGIN SELECT RAISE(ABORT,'Append-only evidence');END;
  CREATE TRIGGER IF NOT EXISTS sales_evidence_no_delete BEFORE DELETE ON sales_evidence BEGIN SELECT RAISE(ABORT,'Append-only evidence');END;''');self.db.commit()
 def prepare(self,ids):
  with self.db:self.db.executemany('INSERT OR IGNORE INTO sales_dossiers(prospect_id) VALUES(?)',[(x,) for x in ids])
 def record(self,prospect,kind,occurred_at,reference):
  if kind not in KINDS or not reference.strip():raise ValueError('Valid event and protected evidence reference required')
  if len(reference)>1000:raise ValueError('Use a file/account reference, not document contents')
  date=datetime.datetime.fromisoformat(occurred_at.replace('Z','+00:00'))
  if date.tzinfo is None or date>datetime.datetime.now(datetime.timezone.utc):raise ValueError('Actual timezone-aware event time required')
  with self.db:self.db.execute('INSERT INTO sales_evidence VALUES(?,?,?,?,?,?)',(uuid.uuid4().hex,prospect,kind,occurred_at,reference,datetime.datetime.now(datetime.timezone.utc).isoformat()))
 def status(self):
  return {'prepared_dossiers':self.db.execute('SELECT count(*) FROM sales_dossiers').fetchone()[0],'recorded_events':self.db.execute('SELECT kind,count(*) FROM sales_evidence GROUP BY kind').fetchall(),'certified_payments':None,'note':'References require human verification; no won/paid inference or external action.'}
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--database',required=True);p.add_argument('--prospect');p.add_argument('--kind',choices=KINDS);p.add_argument('--occurred-at');p.add_argument('--reference');a=p.parse_args();w=Ledger(a.database)
 if a.kind:
  if not all((a.prospect,a.occurred_at,a.reference)):p.error('Event requires prospect, occurred-at and reference')
  w.record(a.prospect,a.kind,a.occurred_at,a.reference)
 print(json.dumps(w.status()));w.db.close()
if __name__=='__main__':main()
