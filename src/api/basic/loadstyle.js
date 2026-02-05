import { axios } from '@/utils/request'


export function listLoadStylePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/loadStyle/listLoadStylePage',
    data: parameter
  })
}

export function saveLoadStyle (parameter) {
  return axios({
    method: 'post',
    url: '/basic/loadStyle/saveLoadStyle',
    data: parameter
  })
}

export function updateLoadStyle (parameter) {
  return axios({
    method: 'post',
    url: '/basic/loadStyle/updateLoadStyle',
    data: parameter
  })
}

export function getLoadStyleById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/loadStyle/getLoadStyleById',
    data: parameter
  })
}

export function deleteLoadStyleById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/loadStyle/deleteLoadStyleById',
    data: parameter
  })
}

export function listLoadStyleAll () {
  return axios({
    method: 'post',
    url: '/basic/loadStyle/listAll'
  })
}