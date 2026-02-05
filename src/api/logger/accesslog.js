import { axios } from '@/utils/request'


export function listServiceAccessLogPage (parameter) {
  return axios({
    method: 'post',
    url: '/logger/serviceAccessLog/listServiceAccessLogPage',
    data: parameter
  })
}

export function getServiceAccessLogById (parameter) {
  return axios({
    method: 'post',
    url: '/logger/serviceAccessLog/getServiceAccessLogById',
    data: parameter
  })
}

export function deleteServiceAccessLogByIds (parameter) {
  return axios({
    method: 'post',
    url: '/logger/serviceAccessLog/deleteServiceAccessLogByIds',
    data: parameter
  })
}