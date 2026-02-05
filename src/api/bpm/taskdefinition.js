import { axios } from '@/utils/request'

export function listTaskDefinition (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskDefinition/listTaskDefinition',
    data: parameter
  });
}

export function updateTaskDefinition (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskDefinition/updateTaskDefinition',
    data: parameter
  });
}

export function listCompletedTaskDefinitionByTaskId (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/taskDefinition/listCompletedTaskDefinitionByTaskId',
    params: parameter
  });
}