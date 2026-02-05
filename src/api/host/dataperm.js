import { axios } from '@/utils/request'


export function listDataPermPage (parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/listDataPermPage',
    data: parameter
  })
}

export function saveDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/saveDataPerm',
    data: parameter
  })
}

export function updateDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/updateDataPerm',
    data: parameter
  })
}

export function getDataPermById (parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/getDataPermById',
    data: parameter
  })
}

export function deleteDataPermById (parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/deleteDataPermById',
    data: parameter
  })
}

export function disableDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/disableDataPerm',
    data: parameter
  })
}

export function enableDataPerm(parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/enableDataPerm',
    data: parameter
  })
}

export function listMenuDataPermValues (parameter) {
  return axios({
    method: 'post',
    url: '/host/dataPerm/listMenuDataPermValues',
    data: parameter
  })
}