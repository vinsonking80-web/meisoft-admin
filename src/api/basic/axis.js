import { axios } from '@/utils/request'


export function listAxisPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axis/listAxisPage',
    data: parameter
  })
}

export function saveAxis (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axis/saveAxis',
    data: parameter
  })
}

export function updateAxis (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axis/updateAxis',
    data: parameter
  })
}

export function getAxisById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axis/getAxisById',
    data: parameter
  })
}

export function deleteAxisById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axis/deleteAxisById',
    data: parameter
  })
}

export function listAxisAll () {
  return axios({
    method: 'post',
    url: '/basic/axis/listAll'
  })
}