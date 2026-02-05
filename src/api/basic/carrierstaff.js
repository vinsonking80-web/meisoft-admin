import { axios } from '@/utils/request'


export function listCarrierstaffPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierstaff/listCarrierstaffPage',
    data: parameter
  })
}

export function saveCarrierstaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierstaff/saveCarrierstaff',
    data: parameter
  })
}

export function updateCarrierstaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierstaff/updateCarrierstaff',
    data: parameter
  })
}

export function getCarrierstaffById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierstaff/getCarrierstaffById',
    data: parameter
  })
}

export function deleteCarrierstaffById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierstaff/deleteCarrierstaffById',
    data: parameter
  })
}


export function freezeCarrierstaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierstaff/freezeCarrierstaff',
    data: parameter
  })
}

export function unfreezeCarrierstaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierstaff/unfreezeCarrierstaff',
    data: parameter
  })
}