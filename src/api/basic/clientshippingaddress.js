import { axios } from '@/utils/request'


export function listClientShippingAddressPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientShippingAddress/listClientShippingAddressPage',
    data: parameter
  })
}

export function saveClientShippingAddress (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientShippingAddress/saveClientShippingAddress',
    data: parameter
  })
}

export function updateClientShippingAddress (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientShippingAddress/updateClientShippingAddress',
    data: parameter
  })
}

export function getClientShippingAddressById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientShippingAddress/getClientShippingAddressById',
    data: parameter
  })
}

export function deleteClientShippingAddressById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientShippingAddress/deleteClientShippingAddressById',
    data: parameter
  })
}