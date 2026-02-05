import { axios } from '@/utils/request'


export function listCarLengthPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carLength/listCarLengthPage',
    data: parameter
  })
}

export function saveCarLength (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carLength/saveCarLength',
    data: parameter
  })
}

export function updateCarLength (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carLength/updateCarLength',
    data: parameter
  })
}

export function getCarLengthById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carLength/getCarLengthById',
    data: parameter
  })
}

export function deleteCarLengthById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carLength/deleteCarLengthById',
    data: parameter
  })
}

export function listCarLengthAll () {
  return axios({
    method: 'post',
    url: '/basic/carLength/listAll'
  })
}