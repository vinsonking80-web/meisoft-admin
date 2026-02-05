import { axios } from '@/utils/request'


export function listCarcolorPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carcolor/listCarcolorPage',
    data: parameter
  })
}

export function saveCarcolor (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carcolor/saveCarcolor',
    data: parameter
  })
}

export function updateCarcolor (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carcolor/updateCarcolor',
    data: parameter
  })
}

export function getCarcolorById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carcolor/getCarcolorById',
    data: parameter
  })
}

export function deleteCarcolorById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carcolor/deleteCarcolorById',
    data: parameter
  })
}

export function listCarcolorAll () {
  return axios({
    method: 'post',
    url: '/basic/carcolor/listAll'
  })
}