#!/usr/bin/env python3
"""Consistent mail-volume snapshot plus transactional CRM dump; never stop production mail."""
import datetime as dt, fcntl, gzip, hashlib, json, os, pathlib, re, shutil, subprocess

ROOT=pathlib.Path('/var/backups/youssefyouyou-mail')
APP=pathlib.Path('/var/www/youssefyouyou.com')
MOUNT=pathlib.Path('/run/portfolio-mail-backup-snapshot')
ORIGIN='/dev/ubuntu-vg/ubuntu-lv'

def run(args, **kw):
    r=subprocess.run(args,capture_output=True,timeout=180,**kw)
    if r.returncode: raise RuntimeError('Backup operation failed: '+args[0])
    return r.stdout

def backup():
    os.umask(0o077); ROOT.mkdir(mode=0o700,parents=True,exist_ok=True)
    lock=open('/run/portfolio-mail-backup.lock','w');fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
    origin=run(['findmnt','-no','SOURCE','/']).decode().strip()
    assert os.path.realpath(origin)==os.path.realpath(ORIGIN)
    assert run(['findmnt','-no','FSTYPE','/']).decode().strip()=='ext4'
    if shutil.disk_usage(ROOT).free<2*1024**3: raise RuntimeError('Insufficient backup disk space')
    stamp=dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%SZ');dest=ROOT/('backup-'+stamp);dest.mkdir(mode=0o700)
    snapname='yy_mail_backup_'+str(os.getpid());snap='/dev/ubuntu-vg/'+snapname
    created=False;mounted=False
    try:
        if MOUNT.exists(): raise RuntimeError('Snapshot mount path already exists; inspect before continuing')
        MOUNT.mkdir(mode=0o700)
        run(['lvcreate','--snapshot','--size','2G','--name',snapname,ORIGIN]);created=True
        run(['mount','-o','ro',snap,str(MOUNT)]);mounted=True
        for name,source in [('stalwart-data.tar.gz','var/lib/docker/volumes/stalwart-data/_data'),('stalwart-etc.tar.gz','var/lib/docker/volumes/stalwart-etc/_data'),('storage.tar.gz','var/www/youssefyouyou.com/backend/storage')]:
            run(['tar','-C',str(MOUNT/source),'-czf',str(dest/name),'.'])
        for source,name in [('home/youssef/.stalwart-admin-credentials.json','stalwart-admin-credentials.json'),('home/youssef/.portfolio-smtp-credentials.json','portfolio-smtp-credentials.json'),('home/youssef/.youssefyouyou-mailbox-credentials.json','mailbox-credentials.json'),('home/youssef/.portfolio-admin-credentials.json','portfolio-admin-credentials.json'),('etc/youssefyouyou/mail-operations.json','mail-operations.json'),('var/www/youssefyouyou.com/backend/.env','backend.env'),('var/www/youssefyouyou.com/frontend/.env.local','frontend.env.local')]:
            shutil.copyfile(MOUNT/source,dest/name);(dest/name).chmod(0o600)
        run(['umount',str(MOUNT)]);mounted=False
        run(['lvremove','-f',snap]);created=False;MOUNT.rmdir()
        php='require "vendor/autoload.php"; $a=require "bootstrap/app.php"; $a->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap(); echo json_encode(config("database.connections.mysql"));'
        config=json.loads(run(['php8.3','-r',php],cwd=APP/'backend'))
        def quote(s): return '"'+str(s).replace('\\','\\\\').replace('"','\\"').replace('\n','\\n')+'"'
        cnf=dest/'.mysql.cnf';cnf.write_text('[client]\n'+''.join(k+'='+quote(v)+'\n' for k,v in [('host',config['host']),('port',config['port']),('user',config['username']),('password',config['password'])]));cnf.chmod(0o600)
        try:
            dump=run(['mysqldump','--defaults-extra-file='+str(cnf),'--single-transaction','--quick','--no-tablespaces','--skip-lock-tables',config['database']])
            with gzip.open(dest/'database.sql.gz','wb',compresslevel=6) as f:f.write(dump)
        finally:cnf.unlink(missing_ok=True)
        (dest/'stalwart-container.json').write_bytes(run(['docker','inspect','stalwart']))
        git=['git','-c','safe.directory='+str(APP)]
        run(git+['bundle','create',str(dest/'source.bundle'),'main'],cwd=APP)
        (dest/'source-sha').write_bytes(run(git+['rev-parse','HEAD'],cwd=APP))
        for f in dest.glob('*.gz'): run(['gzip','-t',str(f)])
        run(git+['bundle','verify',str(dest/'source.bundle')],cwd=APP)
        files={f.name:{'bytes':f.stat().st_size,'sha256':hashlib.file_digest(open(f,'rb'),'sha256').hexdigest()} for f in dest.iterdir() if f.is_file()}
        manifest={'created_at':dt.datetime.now(dt.timezone.utc).isoformat(),'mail_snapshot':'LVM point-in-time including RocksDB WAL; original mail service never stopped','database_snapshot':'single-transaction','files':files}
        (dest/'manifest.json').write_text(json.dumps(manifest,indent=2));(dest/'manifest.json').chmod(0o600)
        latest=ROOT/'latest.tmp';latest.write_text(json.dumps({'directory':str(dest),'created_at':manifest['created_at']}));latest.chmod(0o600);latest.replace(ROOT/'latest.json')
        completed=sorted(x for x in ROOT.iterdir() if x.is_dir() and re.fullmatch(r'backup-\d{8}T\d{6}Z',x.name) and (x/'manifest.json').is_file())
        for old in completed[:-3]:
            assert old.resolve().parent==ROOT.resolve();shutil.rmtree(old)
        return {'directory':str(dest),'verified_files':len(files),'production_mail_stopped':False,'retention_completed_copies':3}
    except Exception:
        if dest.exists() and not (dest/'manifest.json').exists():
            assert dest.resolve().parent==ROOT.resolve() and re.fullmatch(r'backup-\d{8}T\d{6}Z',dest.name)
            shutil.rmtree(dest)
        raise
    finally:
        if mounted:run(['umount',str(MOUNT)]);mounted=False
        if created:
            assert snap.startswith('/dev/ubuntu-vg/yy_mail_backup_')
            run(['lvremove','-f',snap])
        if MOUNT.exists() and not os.path.ismount(MOUNT): MOUNT.rmdir()

if __name__=='__main__':
    try: print(json.dumps(backup()))
    except Exception as e: print(json.dumps({'backup_failed':type(e).__name__,'detail':str(e) if isinstance(e,RuntimeError) else 'Check private backup state; no credentials printed'})); raise SystemExit(1)
