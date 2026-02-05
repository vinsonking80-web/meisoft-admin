import { axios } from '@/utils/request'


export function listShipBalmPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/shipBalm/listShipBalmPage',
    data: parameter
  })
}

export function listShipBalm (parameter) {
  return axios({
    method: 'post',
    url: '/operate/shipBalm/listShipBalm',
    data: parameter
  })
}

export function saveShipBalm (parameter) {
  return axios({
    method: 'post',
    url: '/operate/shipBalm/saveShipBalm',
    data: parameter
  })
}

export function updateShipBalm (parameter) {
  return axios({
    method: 'post',
    url: '/operate/shipBalm/updateShipBalm',
    data: parameter
  })
}

export function getShipBalmById (parameter) {
  return axios({
    method: 'post',
    url: '/operate/shipBalm/getShipBalmById',
    data: parameter
  })
}

export function deleteShipBalmById (parameter) {
  return axios({
    method: 'post',
    url: '/operate/shipBalm/deleteShipBalmById',
    data: parameter
  })
}