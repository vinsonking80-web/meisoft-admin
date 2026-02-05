import { axios } from '@/utils/request'


export function listClientDeliverAddressPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientDeliverAddress/listClientDeliverAddressPage',
    data: parameter
  })
}

export function saveClientDeliverAddress (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientDeliverAddress/saveClientDeliverAddress',
    data: parameter
  })
}

export function updateClientDeliverAddress (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientDeliverAddress/updateClientDeliverAddress',
    data: parameter
  })
}

export function getClientDeliverAddressById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientDeliverAddress/getClientDeliverAddressById',
    data: parameter
  })
}

export function deleteClientDeliverAddressById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/clientDeliverAddress/deleteClientDeliverAddressById',
    data: parameter
  })
}