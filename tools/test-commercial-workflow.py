import importlib.util,pathlib,tempfile,unittest,json,hmac,hashlib,sqlite3
s=importlib.util.spec_from_file_location('workflow',pathlib.Path(__file__).with_name('commercial-workflow.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
class Tests(unittest.TestCase):
 def setUp(self):self.tmp=tempfile.TemporaryDirectory();self.w=m.Workflow(pathlib.Path(self.tmp.name)/'private.sqlite');self.id=self.w.opportunity('fictional','Synthetic scope','MAD','10000')
 def tearDown(self):self.w.db.close();self.tmp.cleanup()
 def test_exact_amount_and_currency(self):
  self.assertEqual(m.minor('0.29'),29)
  for x in ('1.001','NaN','-1','Infinity'):
   with self.assertRaises((ValueError,ArithmeticError)):m.minor(x)
  with self.assertRaises(ValueError):self.w.opportunity('x','y','GBP',1)
 def test_private_output_and_no_issue(self):
  with self.assertRaises(ValueError):m.private_path(m.REPO/'private.sqlite')
  with self.assertRaises(ValueError):self.w.move(self.id,'paid')
  with self.assertRaises(ValueError):self.w.move(self.id,'contract_draft')
 def test_deposit_final_not_double_counted(self):
  self.w.document(self.id,'deposit',5000);self.w.document(self.id,'final',10000)
  self.assertEqual(self.w.balance(self.id)['proposed_scope_minor'],1000000);self.assertIsNone(self.w.balance(self.id)['outstanding_minor'])
 def test_unverified_payment_not_receipt(self):
  self.w.payment_review(self.id,5000,'MAD','synthetic-bank-review')
  self.assertIsNone(self.w.balance(self.id)['verified_received_minor'])
  with self.assertRaises(sqlite3.IntegrityError):self.w.payment_review(self.id,5000,'MAD','synthetic-bank-review')
  with self.assertRaises(ValueError):self.w.payment_review(self.id,10,'EUR','other')
 def test_audit_append_only(self):
  with self.assertRaises(sqlite3.IntegrityError):self.w.db.execute('DELETE FROM audit')
 def test_turnover_boundaries_and_missing_fx(self):
  rows=[{'verified':True,'settled_at':'2026-12-05','currency':'MAD','amount':'170000','client_reference':'synthetic'}]
  r=m.turnover(rows,2026,True);self.assertEqual([x['threshold_percent'] for x in r['warnings']],[70,85]);self.assertEqual(r['same_client_review'],['synthetic'])
  rows.append({'verified':True,'settled_at':'2026-12-05','currency':'EUR','amount':'1','client_reference':'synthetic2','reference':'missing-fx'})
  self.assertFalse(m.turnover(rows,2026,True)['data_complete']);self.assertFalse(m.turnover([],2026)['data_complete'])
 def test_future_tax_year_requires_rule_review(self):
  with self.assertRaises(ValueError):m.turnover([],2027)
 def test_sandbox_signature_replay_and_live_lock(self):
  raw=json.dumps({'event_id':'evt_synthetic','event_type':'transaction.completed','occurred_at':'2026-12-05T12:00:00Z'}).encode();secret='synthetic-test-only';sig='ts=100;h1='+hmac.new(secret.encode(),b'100:'+raw,hashlib.sha256).hexdigest()
  self.assertTrue(m.sandbox_webhook(self.w.db,raw,sig,secret,100)['recorded']);self.assertFalse(m.sandbox_webhook(self.w.db,raw,sig,secret,100)['recorded'])
  for payload,timestamp,env in ((raw+b' ',100,'sandbox'),(raw,106,'sandbox'),(raw,100,'live')):
   with self.assertRaises(ValueError):m.sandbox_webhook(self.w.db,payload,sig,secret,timestamp,env)
if __name__=='__main__':unittest.main()
