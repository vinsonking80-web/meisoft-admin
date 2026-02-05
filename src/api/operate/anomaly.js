import { axios } from '@/utils/request'


export function listAlwaysroadPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/alwaysroad/listAlwaysroadPage',
    data: parameter
  })
}

export function saveAlwaysroad (parameter) {
  return axios({
    method: 'post',
    url: '/basic/alwaysroad/saveAlwaysroad',
    data: parameter
  })
}

export function updateAlwaysroad (parameter) {
  return axios({
    method: 'post',
    url: '/basic/alwaysroad/updateAlwaysroad',
    data: parameter
  })
}

export function getAlwaysroadById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/alwaysroad/getAlwaysroadById',
    data: parameter
  })
}

export function deleteAlwaysroadById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/alwaysroad/deleteAlwaysroadById',
    data: parameter
  })
}

export function listAlwaysroadAll () {
  return axios({
    method: 'post',
    url: '/basic/alwaysroad/listAll'
  })
}