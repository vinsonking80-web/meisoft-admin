import { axios } from '@/utils/request'


export function listCarroadPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carroad/listCarroadPage',
    data: parameter
  })
}

export function saveCarroad (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carroad/saveCarroad',
    data: parameter
  })
}

export function updateCarroad (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carroad/updateCarroad',
    data: parameter
  })
}

export function getCarroadById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carroad/getCarroadById',
    data: parameter
  })
}

export function deleteCarroadById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carroad/deleteCarroadById',
    data: parameter
  })
}

export function listCarroadAll () {
  return axios({
    method: 'post',
    url: '/basic/carroad/listAll'
  })
}