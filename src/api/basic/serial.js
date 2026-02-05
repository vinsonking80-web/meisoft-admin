import { axios } from '@/utils/request'


export function listSerialNumberPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/serialNumber/listSerialNumberPage',
    data: parameter
  })
}

export function saveSerialNumber (parameter) {
  return axios({
    method: 'post',
    url: '/basic/serialNumber/saveSerialNumber',
    data: parameter
  })
}

export function updateSerialNumber (parameter) {
  return axios({
    method: 'post',
    url: '/basic/serialNumber/updateSerialNumber',
    data: parameter
  })
}

export function getSerialNumberById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/serialNumber/getSerialNumberById',
    data: parameter
  })
}

export function deleteSerialNumberById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/serialNumber/deleteSerialNumberById',
    data: parameter
  })
}