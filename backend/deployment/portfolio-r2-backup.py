#!/usr/bin/env python3
"""Approval-gated encrypted R2 replication. Default mode never contacts R2."""
import argparse,datetime,hashlib,json,os,pathlib,stat,subprocess,tempfile,uuid

ACCOUNT='c02ffeccd98d83ab8eb136883d3a0b44'
BUCKET='youssefyouyou-private-backups'
ENDPOINT=f'https://{ACCOUNT}.eu.r2.cloudflarestorage.com'
BASE=pathlib.Path('/var/backups/youssefyouyou-mail')
APPROVAL=pathlib.Path('/etc/youssefyouyou/r2-backup-approval.json')
CREDENTIALS=pathlib.Path('/etc/youssefyouyou/secrets/r2-backup-credentials.env')
KEY=pathlib.Path('/home/youssef/.portfolio-backup-encryption-passphrase')
STATE=pathlib.Path('/var/lib/portfolio-r2-backup')

def sha(path):
 h=hashlib.sha256()
 with path.open('rb') as f:
  for chunk in iter(lambda:f.read(1024*1024),b''):h.update(chunk)
 return h.hexdigest()

def verify_source(source):
 source=source.resolve();base=BASE.resolve()
 if source.parent!=base:raise ValueError('Backup source must be a direct child of the approved backup directory')
 manifest=json.loads((source/'manifest.json').read_text())
 if not manifest.get('files'):raise ValueError('Empty backup manifest')
 created=datetime.datetime.fromisoformat(manifest['created_at'].replace('Z','+00:00'))
 if (datetime.datetime.now(datetime.timezone.utc)-created).total_seconds()>30*3600:raise ValueError('Backup is stale')
 total=0
 for name,entry in manifest['files'].items():
  p=source/name
  if pathlib.Path(name).name!=name or p.is_symlink() or not p.is_file():raise ValueError('Unsafe backup member')
  if p.stat().st_size!=entry['bytes'] or sha(p)!=entry['sha256']:raise ValueError('Backup integrity mismatch')
  total+=entry['bytes']
 return manifest,total

def protected(path,root_only=True):
 s=path.stat()
 if path.is_symlink() or not stat.S_ISREG(s.st_mode) or s.st_mode & 0o077 or (root_only and s.st_uid!=0):raise ValueError('Credential/approval permissions must be owner-only')

def execute(source,manifest):
 protected(APPROVAL);approval=json.loads(APPROVAL.read_text())
 if not (approval.get('approved') is True and approval.get('bucket')==BUCKET and approval.get('jurisdiction')=='eu' and approval.get('private_access_verified') is True):raise ValueError('Explicit destination/transfer approval and private-access verification required')
 protected(CREDENTIALS);protected(KEY,False)
 credentials={}
 for line in CREDENTIALS.read_text().splitlines():
  if line.strip() and not line.lstrip().startswith('#'):
   key,value=line.split('=',1);credentials[key.strip()]=value.strip()
 if not all(credentials.get(k) for k in ['AWS_ACCESS_KEY_ID','AWS_SECRET_ACCESS_KEY']):raise ValueError('Bucket-scoped credentials missing')
 import boto3
 from boto3.s3.transfer import TransferConfig
 s3=boto3.client('s3',endpoint_url=ENDPOINT,region_name='auto',aws_access_key_id=credentials['AWS_ACCESS_KEY_ID'],aws_secret_access_key=credentials['AWS_SECRET_ACCESS_KEY'])
 objects=[]
 for page in s3.get_paginator('list_objects_v2').paginate(Bucket=BUCKET,Prefix='backups/'):
  objects.extend(page.get('Contents',[]))
 STATE.mkdir(mode=0o700,parents=True,exist_ok=True)
 with tempfile.TemporaryDirectory(prefix='encrypted-',dir=STATE) as folder:
  archive=pathlib.Path(folder)/'backup.tar.gpg'
  tar=subprocess.Popen(['tar','-C',str(source),'-cf','-','manifest.json',*manifest['files']],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL)
  try:
   encrypted=subprocess.run(['gpg','--batch','--yes','--pinentry-mode','loopback','--passphrase-file',str(KEY),'--symmetric','--cipher-algo','AES256','--output',str(archive)],stdin=tar.stdout,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
   tar.stdout.close();tar_result=tar.wait()
  finally:
   if tar.poll() is None:tar.kill();tar.wait()
  if encrypted.returncode or tar_result or not archive.is_file():raise RuntimeError('Archive encryption failed')
  size=archive.stat().st_size;digest=sha(archive)
  if sum(o['Size'] for o in objects)+size>9_000_000_000:raise RuntimeError('Approved storage stop threshold reached; owner review required')
  run=datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%dT%H%M%SZ')+'-'+uuid.uuid4().hex[:8]
  prefix='backups/'+run+'/'
  s3.upload_file(str(archive),BUCKET,prefix+'backup.tar.gpg',Config=TransferConfig(max_concurrency=1),ExtraArgs={'ContentType':'application/octet-stream','Metadata':{'sha256':digest}})
  body=s3.get_object(Bucket=BUCKET,Key=prefix+'backup.tar.gpg')['Body'];remote_hash=hashlib.sha256()
  try:
   for chunk in iter(lambda:body.read(1024*1024),b''):remote_hash.update(chunk)
  finally:body.close()
  if remote_hash.hexdigest()!=digest:raise RuntimeError('Remote ciphertext checksum mismatch; no success marker written')
  result={'completed_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'key':prefix+'backup.tar.gpg','bytes':size,'sha256':digest,'source_created_at':manifest['created_at']}
  s3.put_object(Bucket=BUCKET,Key=prefix+'COMPLETED.json',Body=json.dumps(result).encode(),ContentType='application/json')
  # Retention is enabled only after the owner has accepted an isolated restoration test.
  if approval.get('restore_test_verified') is True:
   markers=sorted([o['Key'] for o in objects if o['Key'].endswith('/COMPLETED.json')]+[prefix+'COMPLETED.json'])
   for marker in markers[:-30]:
    old=marker.removesuffix('COMPLETED.json')
    for suffix in ['backup.tar.gpg','COMPLETED.json']:s3.delete_object(Bucket=BUCKET,Key=old+suffix)
  result['stored_bytes_estimate']=sum(o['Size'] for o in objects)+size
  result['storage_warning']=result['stored_bytes_estimate']>=7_000_000_000
  target=STATE/'last-success.json';temporary=STATE/'last-success.tmp';temporary.write_text(json.dumps(result));temporary.chmod(0o600);temporary.replace(target)
  if result['storage_warning']:
   import importlib.util
   spec=importlib.util.spec_from_file_location('mail_health','/usr/local/lib/portfolio-mail-health/portfolio-mail-health.py');health=importlib.util.module_from_spec(spec);spec.loader.exec_module(health)
   health.notify(['Encrypted off-site backup storage estimate exceeds 7 GB; review retention and the shared provider allowance.'])
  print(json.dumps(result))

if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--execute',action='store_true');args=parser.parse_args();os.umask(0o077)
 try:
  source=pathlib.Path(json.loads((BASE/'latest.json').read_text())['directory']);manifest,size=verify_source(source)
  if args.execute:execute(source,manifest)
  else:print(json.dumps({'mode':'DRY RUN — no network transfer','source_created_at':manifest['created_at'],'verified_files':len(manifest['files']),'compressed_bytes':size,'proposed_bucket':BUCKET,'jurisdiction':'eu','approval_present':APPROVAL.exists(),'credentials_present':CREDENTIALS.exists()}))
 except Exception as error:
  # Never print SDK exception payloads or credential-bearing configuration.
  print(json.dumps({'success':False,'error_type':type(error).__name__,'action':'Review protected configuration and backup integrity; no success is recorded.'}));raise SystemExit(1)
