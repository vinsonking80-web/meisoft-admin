import { axios } from '@/utils/request'


export function listFeeReimburPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/listFeeReimburPage',
    data: parameter
  })
}

export function deleteFeeReimburById (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/deleteFeeReimburById',
    data: parameter
  })
}

export function saveFeeReimbur (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/saveFeeReimbur',
    data: parameter
  })
}

export function submitFeeReimbur (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/submitFeeReimbur',
    data: parameter
  })
}

export function updateFeeReimbur (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/updateFeeReimbur',
    data: parameter
  })
}

export function getFeeReimburById (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/getFeeReimburById',
    data: parameter
  })
}

export function accept (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/accept',
    data: parameter
  })
}

export function sendBack (parameter) {
  return axios({
    method: 'post',
    url: '/office/feeReimbur/sendBack',
    data: parameter
  })
}