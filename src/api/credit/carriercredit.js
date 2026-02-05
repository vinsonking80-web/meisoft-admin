import { axios } from '@/utils/request'


export function listCarrierCreditPage (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carrierCredit/listCarrierCreditPage',
    data: parameter
  })
}

export function saveCarrierCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carrierCredit/saveCarrierCredit',
    data: parameter
  })
}

export function updateCarrierCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carrierCredit/updateCarrierCredit',
    data: parameter
  })
}

export function getCarrierCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carrierCredit/getCarrierCreditById',
    data: parameter
  })
}

export function deleteCarrierCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carrierCredit/deleteCarrierCreditById',
    data: parameter
  })
}
