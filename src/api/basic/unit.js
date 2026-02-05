import { axios } from '@/utils/request'

export function listUnitPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/unit/listUnitPage',
    data: parameter
  })
}

export function saveUnit (parameter) {
  return axios({
    method: 'post',
    url: '/basic/unit/saveUnit',
    data: parameter
  })
}

export function updateUnit (parameter) {
  return axios({
    method: 'post',
    url: '/basic/unit/updateUnit',
    data: parameter
  })
}

export function getUnitById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/unit/getUnitById',
    data: parameter
  })
}

export function deleteUnitById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/unit/deleteUnitById',
    data: parameter
  })
}

export function listUnitAll () {
  return axios({
    method: 'post',
    url: '/basic/unit/listAll'
  })
}