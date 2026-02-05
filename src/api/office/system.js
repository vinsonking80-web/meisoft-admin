import { axios } from '@/utils/request'


export function listSystemPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/system/listSystemPage',
    data: parameter
  })
}

export function deleteSystemById (parameter) {
  return axios({
    method: 'post',
    url: '/office/system/deleteSystemById',
    data: parameter
  })
}

export function saveSystem (parameter) {
  return axios({
    method: 'post',
    url: '/office/system/saveSystem',
    data: parameter
  })
}

export function updateSystem (parameter) {
  return axios({
    method: 'post',
    url: '/office/system/updateSystem',
    data: parameter
  })
}

export function getSystemById (parameter) {
  return axios({
    method: 'post',
    url: '/office/system/getSystemById',
    data: parameter
  })
}

export function pushSystem (parameter) {
  return axios({
    method: 'post',
    url: '/office/system/pushSystem',
    data: parameter
  })
}

export function unPushSystem (parameter) {
  return axios({
    method: 'post',
    url: '/office/system/unPushSystem',
    data: parameter
  })
}

export function listIndexSystem () {
  return axios({
    method: 'post',
    url: '/office/system/listIndexSystem'
  })
}