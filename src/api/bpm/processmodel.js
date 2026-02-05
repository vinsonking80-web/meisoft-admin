import { axios } from '@/utils/request'


export function listProcessModelPage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/listProcessModelPage',
    data: parameter
  });
}

export function saveProcessModel (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/saveProcessModel',
    data: parameter
  });
}

export function saveProcessModelJson (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/saveProcessModelJson',
    data: parameter
  });
}

export function updateProcessModel (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/updateProcessModel',
    data: parameter
  });
}

export function getProcessModelById (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/getProcessModelById',
    params: parameter
  });
}

export function getProcessModelJsonById (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/getProcessModelJsonById',
    params: parameter
  });
}

export function deleteProcessModelById (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/deleteProcessModelById',
    params: parameter
  });
}

export function deployProcessModelById (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/deployProcessModelById',
    params: parameter
  });
}

export function listProcessModelVersion (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/listProcessModelVersion',
    params: parameter
  });
}

export function cloneProcessModel (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/cloneProcessModel',
    data: parameter
  });
}

export function removeProcessModelByLogic (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/removeProcessModelByLogic',
    data: parameter
  });
}

export function exportProcessModel (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processModel/exportProcessModel',
    params: parameter,
    responseType: 'arraybuffer'
  });
}