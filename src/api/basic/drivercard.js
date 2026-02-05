import { axios } from '@/utils/request'


export function listDriverCardPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverCard/listDriverCardPage',
    data: parameter
  })
}

export function saveDriverCard (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverCard/saveDriverCard',
    data: parameter
  })
}

export function updateDriverCard (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverCard/updateDriverCard',
    data: parameter
  })
}

export function getDriverCardById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverCard/getDriverCardById',
    data: parameter
  })
}

export function deleteDriverCardById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverCard/deleteDriverCardById',
    data: parameter
  })
}