import { axios } from '@/utils/request'


export function listLogisticsparkPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/listLogisticsparkPage',
    data: parameter
  })
}

export function listLogisticsparkcheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/listLogisticsparkcheckPage',
    data: parameter
  })
}

export function saveLogisticspark (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/saveLogisticspark',
    data: parameter
  })
}

export function updateLogisticspark (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/updateLogisticspark',
    data: parameter
  })
}

export function getLogisticsparkById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/getLogisticsparkById',
    data: parameter
  })
}

export function deleteLogisticsparkById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/deleteLogisticsparkById',
    data: parameter
  })
}


export function checkPassPark (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/checkPassPark',
    data: parameter
  })
}

export function checkBackPark (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/checkBackPark',
    data: parameter
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/logisticspark/listSelector',
    params: parameter
  })
}