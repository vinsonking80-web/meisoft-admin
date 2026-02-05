import { axios } from '@/utils/request'


export function listAxlePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axle/listAxlePage',
    data: parameter
  })
}

export function saveAxle (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axle/saveAxle',
    data: parameter
  })
}

export function updateAxle (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axle/updateAxle',
    data: parameter
  })
}

export function getAxleById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axle/getAxleById',
    data: parameter
  })
}

export function deleteAxleById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/axle/deleteAxleById',
    data: parameter
  })
}

export function listAxleAll () {
  return axios({
    method: 'post',
    url: '/basic/axle/listAll'
  })
}