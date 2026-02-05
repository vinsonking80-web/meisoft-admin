import { axios } from '@/utils/request'


export function listDriverinvestPage (parameter) {
  return axios({
    method: 'post',
    url: '/pay/driverinvest/listDriverinvestPage',
    data: parameter
  })
}

export function saveDriverinvest (parameter) {
  return axios({
    method: 'post',
    url: '/pay/driverinvest/saveDriverinvest',
    data: parameter
  })
}

export function updateDriverinvest (parameter) {
  return axios({
    method: 'post',
    url: '/pay/driverinvest/updateDriverinvest',
    data: parameter
  })
}

export function getDriverinvestById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/driverinvest/getDriverinvestById',
    data: parameter
  })
}

export function deleteDriverinvestById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/driverinvest/deleteDriverinvestById',
    data: parameter
  })
}