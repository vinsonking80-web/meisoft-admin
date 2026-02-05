import { axios } from '@/utils/request'


export function listCarrierPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/listCarrierPage',
    data: parameter
  })
}
export function listCarriercheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/listCarriercheckPage',
    data: parameter
  })
}
export function saveCarrier (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/saveCarrier',
    data: parameter
  })
}

export function updateCarrier (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/updateCarrier',
    data: parameter
  })
}

export function getCarrierById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/getCarrierById',
    data: parameter
  })
}

export function deleteCarrierById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/deleteCarrierById',
    data: parameter
  })
}

export function checkPassCarrier (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/checkPassCarrier',
    data: parameter
  })
}

export function checkBackCarrier (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/checkBackCarrier',
    data: parameter
  })
}

export function freezeCarrier (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/freezeCarrier',
    data: parameter
  })
}

export function unfreezeCarrier (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/unfreezeCarrier',
    data: parameter
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carrier/listSelector',
    params: parameter
  })
}