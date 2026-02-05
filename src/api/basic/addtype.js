import { axios } from '@/utils/request'


export function listAddtypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/addtype/listAddtypePage',
    data: parameter
  })
}

export function saveAddtype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/addtype/saveAddtype',
    data: parameter
  })
}

export function updateAddtype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/addtype/updateAddtype',
    data: parameter
  })
}

export function getAddtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/addtype/getAddtypeById',
    data: parameter
  })
}

export function deleteAddtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/addtype/deleteAddtypeById',
    data: parameter
  })
}

export function listAddtypeAll () {
  return axios({
    method: 'post',
    url: '/basic/addtype/listAll'
  })
}