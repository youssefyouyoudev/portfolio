import datetime,hashlib,importlib.util,json,pathlib,tempfile,unittest
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('r2',pathlib.Path(__file__).parents[1]/'portfolio-r2-backup.py');r2=importlib.util.module_from_spec(spec);spec.loader.exec_module(r2)
class IntegrityGates(unittest.TestCase):
 def setUp(self):
  self.temp=tempfile.TemporaryDirectory();self.base=pathlib.Path(self.temp.name);self.source=self.base/'backup';self.source.mkdir();(self.source/'database.gz').write_bytes(b'test compressed backup')
  self.manifest={'created_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'files':{'database.gz':{'bytes':22,'sha256':hashlib.sha256(b'test compressed backup').hexdigest()}}};self.write();self.basepatch=patch.object(r2,'BASE',self.base);self.basepatch.start()
 def tearDown(self):self.basepatch.stop();self.temp.cleanup()
 def write(self):(self.source/'manifest.json').write_text(json.dumps(self.manifest))
 def test_intact_source_passes(self):self.assertEqual(r2.verify_source(self.source)[1],22)
 def test_corruption_rejected(self):
  (self.source/'database.gz').write_bytes(b'corrupt')
  with self.assertRaises(ValueError):r2.verify_source(self.source)
 def test_traversal_rejected(self):
  self.manifest['files']={'../outside':{'bytes':0,'sha256':''}};self.write()
  with self.assertRaises(ValueError):r2.verify_source(self.source)
 def test_stale_backup_rejected(self):
  self.manifest['created_at']='2020-01-01T00:00:00Z';self.write()
  with self.assertRaises(ValueError):r2.verify_source(self.source)
 def test_unapproved_transfer_fails_before_network(self):
  with patch.object(r2,'APPROVAL',self.base/'absent'):
   with self.assertRaises(FileNotFoundError):r2.execute(self.source,self.manifest)
if __name__=='__main__':unittest.main()
