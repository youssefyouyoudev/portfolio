import importlib.util,pathlib,subprocess,unittest
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('health',pathlib.Path(__file__).parents[1]/'portfolio-mail-health.py')
health=importlib.util.module_from_spec(spec);spec.loader.exec_module(health)
def result(text,code=0):return subprocess.CompletedProcess([],code,text,'')
class WorkerRecoveryTests(unittest.TestCase):
 def test_clean_hourly_recycle_can_recover_without_false_alarm(self):
  with patch.object(health,'run',side_effect=[result('activating',3),result('ActiveState=activating\nSubState=auto-restart\nExecMainStatus=0'),result('active')]),patch.object(health.time,'sleep') as wait:
   self.assertEqual(health.service_status('portfolio_worker',[]).stdout,'active');wait.assert_called_once()
 def test_failed_exit_does_not_receive_clean_restart_grace(self):
  with patch.object(health,'run',side_effect=[result('activating',3),result('ActiveState=activating\nSubState=auto-restart\nExecMainStatus=1')]),patch.object(health.time,'sleep') as wait:
   self.assertNotEqual(health.service_status('portfolio_worker',[]).returncode,0);wait.assert_not_called()
 def test_a_stopped_worker_is_not_masked(self):
  with patch.object(health,'run',side_effect=[result('inactive',3),result('ActiveState=inactive\nSubState=dead\nExecMainStatus=0')]),patch.object(health.time,'sleep') as wait:
   self.assertEqual(health.service_status('portfolio_worker',[]).stdout,'inactive');wait.assert_not_called()
 def test_clean_restart_that_stays_down_still_fails(self):
  with patch.object(health,'run',side_effect=[result('activating',3),result('ActiveState=activating\nSubState=auto-restart\nExecMainStatus=0'),result('failed',3)]),patch.object(health.time,'sleep'):
   self.assertNotEqual(health.service_status('portfolio_worker',[]).returncode,0)
class ScheduledReportTests(unittest.TestCase):
 def message(self,report=True,retries=0,due='2026-12-05T02:00:00Z'):
  return {'createdAt':'2026-12-05T00:00:00Z','flags':{'report':report},'recipients':{'recipient@example.test':{'retryCount':retries,'retryDue':due,'status':{'@type':'Scheduled'}}}}
 def test_future_initial_system_report_is_not_stuck(self):
  self.assertFalse(health.queued_message_overdue(self.message(),health.timestamp('2026-12-05T01:00:00Z')))
 def test_customer_message_is_not_exempt(self):
  self.assertTrue(health.queued_message_overdue(self.message(report=False),health.timestamp('2026-12-05T01:00:00Z')))
 def test_failed_report_retry_is_not_exempt(self):
  self.assertTrue(health.queued_message_overdue(self.message(retries=1),health.timestamp('2026-12-05T01:00:00Z')))
 def test_report_past_scheduled_attempt_alerts(self):
  self.assertTrue(health.queued_message_overdue(self.message(),health.timestamp('2026-12-05T03:00:00Z')))
if __name__=='__main__':unittest.main()
