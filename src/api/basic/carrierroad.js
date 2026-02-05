import { axios } from '@/utils/request'


export function listCarrierroadPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierroad/listCarrierroadPage',
    data: parameter
  })
}

export function saveCarrierroad (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierroad/saveCarrierroad',
    data: parameter
  })
}

export function updateCarrierroad (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierroad/updateCarrierroad',
    data: parameter
  })
}

export function getCarrierroadById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierroad/getCarrierroadById',
    data: parameter
  })
}

export function deleteCarrierroadById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrierroad/deleteCarrierroadById',
    data: parameter
  })
}