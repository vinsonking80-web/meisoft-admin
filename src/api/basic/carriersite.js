import { axios } from '@/utils/request'


export function listCarriersitePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carriersite/listCarriersitePage',
    data: parameter
  })
}

export function saveCarriersite (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carriersite/saveCarriersite',
    data: parameter
  })
}

export function updateCarriersite (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carriersite/updateCarriersite',
    data: parameter
  })
}

export function getCarriersiteById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carriersite/getCarriersiteById',
    data: parameter
  })
}

export function deleteCarriersiteById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carriersite/deleteCarriersiteById',
    data: parameter
  })
}