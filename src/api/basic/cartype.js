import { axios } from '@/utils/request'


export function listCarTypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carType/listCarTypePage',
    data: parameter
  })
}

export function saveCarType (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carType/saveCarType',
    data: parameter
  })
}

export function updateCarType (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carType/updateCarType',
    data: parameter
  })
}

export function getCarTypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carType/getCarTypeById',
    data: parameter
  })
}

export function deleteCarTypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/carType/deleteCarTypeById',
    data: parameter
  })
}

export function listCarTypeAll () {
  return axios({
    method: 'post',
    url: '/basic/carType/listAll'
  })
}