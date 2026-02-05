import { axios } from '@/utils/request'


export function listDriverCreditPage (parameter) {
  return axios({
    method: 'post',
    url: '/credit/driverCredit/listDriverCreditPage',
    data: parameter
  })
}

export function saveDriverCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/driverCredit/saveDriverCredit',
    data: parameter
  })
}

export function updateDriverCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/driverCredit/updateDriverCredit',
    data: parameter
  })
}

export function getDriverCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/driverCredit/getDriverCreditById',
    data: parameter
  })
}

export function deleteDriverCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/driverCredit/deleteDriverCreditById',
    data: parameter
  })
}
