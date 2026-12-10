import importlib.util,pathlib,tempfile,unittest,sqlite3
s=importlib.util.spec_from_file_location('ledger',pathlib.Path(__file__).with_name('sales-activity.py'));m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
class Tests(unittest.TestCase):
 def setUp(self):self.tmp=tempfile.TemporaryDirectory();self.w=m.Ledger(pathlib.Path(self.tmp.name)/'sales.sqlite');self.w.prepare(['fictional'])
 def tearDown(self):self.w.db.close();self.tmp.cleanup()
 def test_payment_evidence_does_not_certify_payment(self):
  self.w.record('fictional','payment_evidence_for_review','2026-12-01T00:00:00Z','synthetic/proof');self.assertIsNone(self.w.status()['certified_payments'])
 def test_append_only_and_duplicate(self):
  self.w.record('fictional','reply_received','2026-12-01T00:00:00Z','synthetic/reply')
  with self.assertRaises(sqlite3.IntegrityError):self.w.record('fictional','reply_received','2026-12-01T00:00:00Z','synthetic/reply')
  with self.assertRaises(sqlite3.IntegrityError):self.w.db.execute('DELETE FROM sales_evidence')
 def test_invalid_event_and_private_path(self):
  with self.assertRaises(ValueError):self.w.record('fictional','paid','2026-12-01T00:00:00Z','x')
  with self.assertRaises(ValueError):self.w.record('fictional','reply_received','2026-12-01T00:00:00','x')
  with self.assertRaises(ValueError):m.Ledger(m.REPO/'sales.sqlite')
if __name__=='__main__':unittest.main()
