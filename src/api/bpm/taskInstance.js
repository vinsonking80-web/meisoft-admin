import { axios } from '@/utils/request'


export function listHisApprovalPage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/listHisApprovalPage',
    data: parameter
  });
}

export function getCurrentTaskInstanceByTaskId (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/getCurrentTaskInstanceByTaskId',
    params: parameter
  });
}

export function getCurrentTaskInstanceByBusinessKey (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/getCurrentTaskInstanceByBusinessKey',
    params: parameter
  });
}

export function listCompletedTaskDefinition (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/listCompletedTaskDefinition',
    data: parameter
  });
}

export function listApplyTaskPage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/listApplyTaskPage',
    data: parameter
  });
}

export function listTodoTaskPage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/listTodoTaskPage',
    data: parameter
  });
}

export function listHaveDownTaskPage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/listHaveDownTaskPage',
    data: parameter
  });
}

export function getCurrentTaskInstanceExtraByBusinessKeyAndAssigneeId (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/getCurrentTaskInstanceExtraByBusinessKeyAndAssigneeId',
    data: parameter
  });
}

export function withdrawByTaskId (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/withdrawByTaskId',
    data: parameter
  });
}

export function listTaskInstancePage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/listTaskInstancePage',
    data: parameter
  });
}

export function accept (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/accept',
    data: parameter
  });
}

export function agree (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/agree',
    data: parameter
  });
}

export function disagree (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/disagree',
    data: parameter
  });
}

export function sendBack (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/sendBack',
    data: parameter
  });
}

export function sendBackStartTask (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskInstance/sendBackStartTask',
    data: parameter
  });
}