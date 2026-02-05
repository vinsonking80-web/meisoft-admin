import { axios } from '@/utils/request'


export function listCarSourceTypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carSourceType/listCarSourceTypePage',
    data: parameter
  })
}

export function saveCarSourceType (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carSourceType/saveCarSourceType',
    data: parameter
  })
}

export function updateCarSourceType (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carSourceType/updateCarSourceType',
    data: parameter
  })
}

export function getCarSourceTypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carSourceType/getCarSourceTypeById',
    data: parameter
  })
}

export function deleteCarSourceTypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carSourceType/deleteCarSourceTypeById',
    data: parameter
  })
}

export function listCarSourceTypeAll () {
  return axios({
    method: 'post',
    url: '/basic/carSourceType/listAll'
  })
}