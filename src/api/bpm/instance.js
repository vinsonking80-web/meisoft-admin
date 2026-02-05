import { axios } from '@/utils/request'


export function listProcessInstancePage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processInstance/listProcessInstancePage',
    data: parameter
  })
}

export function finishInstanceById (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/instance/finishInstanceById',
    data: parameter
  })
}

export function withdrawInstance (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/instance/withdrawInstance',
    data: parameter
  })
}

export function removeInstance (url, parameter) {
  return axios({
    method: 'post',
    url: url,
    data: parameter
  })
}