#!/usr/bin/env python3
"""Read-only acceptance checks. Does not reboot, restart, submit forms or send email."""
import json,subprocess,ssl,socket,urllib.request,datetime,sys
results=[]
def record(name,ok,detail):results.append({'check':name,'ok':bool(ok),'detail':detail})
for host in ['www.youssefyouyou.com','erplus.ma','ayakantana.com','rifimedia.com','rifitv.com','invoix.ma','telenador.ma','freeopenai.youssefyouyou.com','control-api.youssefyouyou.com','api.youssefyouyou.com/api/profile','blog.youssefyouyou.com']:
 try:
  request=urllib.request.Request('https://'+host+'/',headers={'User-Agent':'YY-Operations-Health/1.0'})
  with urllib.request.urlopen(request,timeout=30) as r:record(host,r.status==200,{'status':r.status,'final':r.url})
 except Exception as e:record(host,False,type(e).__name__+': '+str(e)[:120])
for unit in ['nginx','php8.3-fpm','mysql','docker','cloudflared','tailscaled','pm2-youssef','portfolio-inquiry-worker','erplus-queue','rifitv-queue','youpanel-queue','cron','ufw','portfolio-mail-health.timer','portfolio-mail-backup.timer']:
 r=subprocess.run(['systemctl','is-active',unit],capture_output=True,text=True);record(unit,r.returncode==0,r.stdout.strip())
for port in [465,993]:
 try:
  with ssl.create_default_context().wrap_socket(socket.create_connection(('mail.erplus.ma',port),15),server_hostname='mail.erplus.ma') as s:record('mail TLS '+str(port),True,s.getpeercert()['notAfter'])
 except Exception as e:record('mail TLS '+str(port),False,type(e).__name__)
for name,command in [('mysql ping',['sudo','-n','mysqladmin','ping']),('nginx config',['sudo','-n','nginx','-t']),('containers',['sudo','-n','docker','ps','--format','{{.Names}} {{.Status}}'])]:
 r=subprocess.run(command,capture_output=True,text=True,timeout=30);record(name,r.returncode==0,(r.stdout+r.stderr).strip()[:1500])
print(json.dumps({'checked_at':datetime.datetime.now(datetime.timezone.utc).isoformat(),'checks':results},indent=2))
sys.exit(0 if all(r['ok'] for r in results) else 1)
