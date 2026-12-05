#!/usr/bin/env python3
"""Read-only mail checks; no Brevo API key and no claim of provider-wide credit balance."""
import argparse, base64, datetime as dt, email.message, http.client, json, os
import pathlib, re, shutil, smtplib, socket, ssl, subprocess, time

STATE = pathlib.Path('/var/lib/portfolio-mail-health')
ADMIN = pathlib.Path('/home/youssef/.stalwart-admin-credentials.json')
SMTP = pathlib.Path('/home/youssef/.portfolio-smtp-credentials.json')
APP = '/var/www/youssefyouyou.com/backend'
HOST = 'mail.erplus.ma'
CONFIG = pathlib.Path('/etc/youssefyouyou/mail-operations.json')

def run(args, **kwargs):
    return subprocess.run(args, capture_output=True, text=True, timeout=35, **kwargs)

def service_status(name, args):
    result=run(args)
    if name=='portfolio_worker' and result.stdout.strip()!='active':
        details=run(['systemctl','show','portfolio-inquiry-worker.service','--property=ActiveState,SubState,ExecMainStatus'])
        state=dict(line.split('=',1) for line in details.stdout.splitlines() if '=' in line)
        # queue:work exits cleanly at --max-time; systemd intentionally waits five seconds.
        if state.get('ActiveState')=='activating' and state.get('SubState')=='auto-restart' and state.get('ExecMainStatus')=='0':
            time.sleep(7)
            result=run(args)
    return result

class Management(http.client.HTTPSConnection):
    def __init__(self):
        super().__init__(HOST, 18443, timeout=20, context=ssl.create_default_context())
    def connect(self):
        self.sock = self._context.wrap_socket(socket.create_connection(('127.0.0.1', 18443), 20), server_hostname=HOST)

def jmap(calls):
    a = json.loads(ADMIN.read_text())
    c = Management()
    auth = base64.b64encode((a['username'] + ':' + a['password']).encode()).decode()
    c.request('POST', '/jmap/', json.dumps({'using':['urn:ietf:params:jmap:core','urn:stalwart:jmap'], 'methodCalls':calls}), {'Host':HOST,'Authorization':'Basic '+auth,'Content-Type':'application/json'})
    r = c.getresponse()
    if r.status != 200:
        raise RuntimeError('Management unavailable')
    body = json.loads(r.read()); c.close()
    if any(m == 'error' for m, _, _ in body['methodResponses']):
        raise RuntimeError('Management query rejected')
    return {tag:data for _,data,tag in body['methodResponses']}

def timestamp(value):
    return dt.datetime.fromisoformat(value.replace('Z','+00:00')).timestamp()

def queued_message_overdue(message, now):
    recipients=list(message.get('recipients',{}).values())
    # Stalwart batches aggregate DMARC reports for a future first attempt.
    # Only exempt untouched system reports; customer mail and failed retries retain alerts.
    if message.get('flags',{}).get('report') and recipients and all(
        recipient.get('retryCount') == 0
        and recipient.get('status',{}).get('@type') == 'Scheduled'
        and recipient.get('retryDue') and timestamp(recipient['retryDue']) > now
        for recipient in recipients
    ):
        return False
    return now-timestamp(message['createdAt']) > 300

def atomic(path, value):
    tmp = path.with_suffix('.tmp')
    tmp.write_text(json.dumps(value, indent=2)); tmp.chmod(0o600); tmp.replace(path)

def notify(issues, test=False):
    c = json.loads(SMTP.read_text())
    msg = email.message.EmailMessage()
    msg['From'] = 'YoussefYouyou <contact@youssefyouyou.com>'
    msg['To'] = json.loads(CONFIG.read_text())['owner_email']
    msg['Reply-To'] = 'contact@youssefyouyou.com'
    msg['Subject'] = '[OWNER TEST] Mail monitor verification' if test else '[OPERATIONS] YoussefYouyou mail health'
    msg.set_content(('Owner-authorized monitor delivery test; no incident is simulated.\n' if test else 'Mail operations status changed.\n') + '\n'.join(issues or ['No current local health alerts.']) + '\n\nInspect systemctl status portfolio-mail-health.timer and the protected status file /var/lib/portfolio-mail-health/status.json. This monitor does not know the authoritative Brevo account-wide credit balance. No commercial action is requested.')
    with smtplib.SMTP_SSL(c['host'], int(c['port']), context=ssl.create_default_context(), timeout=20) as s:
        s.login(c['username'], c['password']); s.send_message(msg)

def check():
    now = time.time(); out = {'checked_at':dt.datetime.now(dt.timezone.utc).isoformat(), 'provider_balance_verified':False, 'quota_coverage':'Stalwart relay log only; other Brevo channels excluded', 'configured_daily_budget':300}; issues=[]
    def issue(text):
        issues.append(text)
    for name,args in [('stalwart',['docker','inspect','--format','{{.State.Status}}','stalwart']),('portfolio_worker',['systemctl','is-active','portfolio-inquiry-worker.service'])]:
        r=service_status(name,args); out[name]=r.stdout.strip()
        if r.returncode or out[name] not in ['running','active']: issue(name+' is not running')
    if run(['systemctl','is-failed','portfolio-mail-backup.service']).stdout.strip()=='failed': issue('The scheduled mail/CRM backup failed')
    out['obsolete_api_key_absent']=not pathlib.Path('/etc/youssefyouyou/secrets/brevo-api.key').exists()
    if not out['obsolete_api_key_absent']: issue('Obsolete Brevo API credential file reappeared')
    for port in [465,993]:
        try:
            with ssl.create_default_context().wrap_socket(socket.create_connection((HOST,port),20),server_hostname=HOST) as s:
                days=(ssl.cert_time_to_seconds(s.getpeercert()['notAfter'])-now)/86400
            out['tls_'+str(port)+'_days']=round(days,1)
            if days<21: issue('TLS certificate has fewer than 21 days remaining on '+str(port))
        except Exception as e: out['tls_'+str(port)+'_error']=type(e).__name__; issue('TLS validation failed on '+str(port))
    php='require "vendor/autoload.php"; $a=require "bootstrap/app.php"; $a->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap(); echo json_encode(["jobs"=>Illuminate\\Support\\Facades\\DB::table("jobs")->count(),"failed_jobs"=>Illuminate\\Support\\Facades\\DB::table("failed_jobs")->count(),"oldest_job"=>Illuminate\\Support\\Facades\\DB::table("jobs")->min("created_at"),"smtp"=>config("mail.default"),"enabled"=>config("consultancy.notify")]);'
    try:
        r=run(['php8.3','-r',php],cwd=APP); q=json.loads(r.stdout); out['laravel']=q
        if q['failed_jobs']: issue('Laravel has failed mail jobs requiring review')
        if q['oldest_job'] and now-int(q['oldest_job'])>300: issue('Laravel queue contains a job older than five minutes')
        if q['smtp']!='smtp' or not q['enabled']: issue('Production inquiry SMTP notifications are disabled')
    except Exception as e: out['laravel_error']=type(e).__name__; issue('Laravel queue/configuration query failed')
    try:
        d=jmap([['x:QueuedMessage/query',{'limit':100,'calculateTotal':True},'queue'],['x:Task/query',{'limit':100},'tasks']])
        out['stalwart_queue']=d['queue'].get('total',len(d['queue']['ids']))
        calls=[]
        if d['queue']['ids']: calls.append(['x:QueuedMessage/get',{'ids':d['queue']['ids']},'messages'])
        if d['tasks']['ids']: calls.append(['x:Task/get',{'ids':d['tasks']['ids']},'tasks'])
        details=jmap(calls) if calls else {}
        for x in details.get('messages',{}).get('list',[]):
            if queued_message_overdue(x,now): issue('Stalwart queue has an overdue message older than five minutes'); break
        tasks=details.get('tasks',{}).get('list',[])
        acme=[x for x in tasks if x.get('@type')=='AcmeRenewal' and x.get('domainId')=='b']
        out['mail_acme_scheduled']=bool(acme); out['mail_acme_due']=[x.get('due') for x in acme]
        if not acme: issue('Mail certificate ACME renewal task is missing')
        if any(x.get('status',{}).get('@type')=='Failed' for x in tasks): issue('Stalwart has a failed background task')
    except Exception as e: out['management_error']=type(e).__name__; issue('Stalwart queue/renewal query failed')
    day=dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT00:00:00Z')
    r=run(['docker','logs','--since',day,'--tail','100000','stalwart'])
    lines=re.sub(r'\x1b\[[0-9;]*m','',r.stdout+r.stderr).splitlines(); accepted={}; quota_errors=0
    for line in lines:
        if '(delivery.delivered)' in line and 'smtp-relay.brevo.com' in line:
            q=re.search(r'queueId\s*=\s*(\d+)',line); n=re.search(r'total\s*=\s*(\d+)',line)
            if q: accepted[q.group(1)]=max(accepted.get(q.group(1),0),int(n.group(1)) if n else 1)
        if any(w in line.lower() for w in ['quota exceeded','daily limit','sending limit','not enough credits','credit limit']): quota_errors+=1
    out['observed_relay_recipients_utc_today']=sum(accepted.values()); out['quota_error_events_today']=quota_errors
    if r.returncode: issue('Shared relay log inspection failed')
    for count,percent in [(210,70),(255,85),(285,95),(300,100)]:
        if out['observed_relay_recipients_utc_today']>=count:
            issue('Observed UTC-day relay usage reached '+str(percent)+'% of the 300-message budget; this is not the authoritative provider-wide balance or a verified reset window')
    if quota_errors: issue('Provider quota/credit rejection observed; check Brevo account')
    usage=shutil.disk_usage('/'); out['disk_used_percent']=round(100*usage.used/usage.total,1)
    if usage.used/usage.total>=.90: issue('Server disk usage is at least 90%')
    try:
        latest=pathlib.Path('/var/backups/youssefyouyou-mail/latest.json')
        if latest.exists():
            p=pathlib.Path(json.loads(latest.read_text())['directory']); archives=[p/'database.sql.gz',p/'stalwart-data.tar.gz']
        else:
            p=pathlib.Path('/home/youssef/.portfolio-phase5-backup').read_text().strip(); archives=[pathlib.Path(p)/'database.sql.gz',pathlib.Path('/home/youssef/portfolio-phase5-private/stalwart-data-before.tar.gz')]
        out['backup_age_hours']={x.name:round((now-x.stat().st_mtime)/3600,1) for x in archives}
        if any(now-x.stat().st_mtime>36*3600 for x in archives): issue('A verified recovery backup is older than 36 hours; take a new consistent backup')
    except Exception as e: out['backup_error']=type(e).__name__; issue('Recovery backup availability check failed')
    out['issues']=list(dict.fromkeys(issues)); out['healthy']=not out['issues']; return out

if __name__=='__main__':
    parser=argparse.ArgumentParser(); parser.add_argument('--test-alert',action='store_true'); args=parser.parse_args()
    os.umask(0o077); STATE.mkdir(mode=0o700,exist_ok=True)
    if args.test_alert:
        notify([],True); print(json.dumps({'test_alert_smtp_accepted':True,'receipt_verification_required':True})); raise SystemExit(0)
    result=check(); previous={}
    try: previous=json.loads((STATE/'status.json').read_text())
    except FileNotFoundError: pass
    result['last_alert_at']=previous.get('last_alert_at',0)
    if (result['issues'] or previous.get('issues')) and (result['issues']!=previous.get('issues') or time.time()-result['last_alert_at']>21600):
        try: notify(result['issues']); result['last_alert_at']=time.time()
        except Exception as e: result['alert_error']=type(e).__name__
    atomic(STATE/'status.json',result); print(json.dumps(result))
    raise SystemExit(0 if result['healthy'] else 1)
