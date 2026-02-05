import { axios } from '@/utils/request'


export function listStationPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/station/listStationPage',
    data: parameter
  })
}

export function saveStation (parameter) {
  return axios({
    method: 'post',
    url: '/basic/station/saveStation',
    data: parameter
  })
}

export function updateStation (parameter) {
  return axios({
    method: 'post',
    url: '/basic/station/updateStation',
    data: parameter
  })
}

export function getStationById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/station/getStationById',
    data: parameter
  })
}

export function deleteStationById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/station/deleteStationById',
    data: parameter
  })
}

export function listStationAll () {
  return axios({
    method: 'post',
    url: '/basic/station/listAll'
  })
}