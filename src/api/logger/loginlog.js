import { axios } from '@/utils/request'


export function listLoginLogPage (parameter) {
  return axios({
    method: 'post',
    url: '/logger/loginLog/listLoginLogPage',
    data: parameter
  })
}

export function getLoginLogById (parameter) {
  return axios({
    method: 'post',
    url: '/logger/loginLog/getLoginLogById',
    data: parameter
  })
}

export function deleteLoginLogByIds (parameter) {
  return axios({
    method: 'post',
    url: '/logger/loginLog/deleteLoginLogByIds',
    data: parameter
  })
}