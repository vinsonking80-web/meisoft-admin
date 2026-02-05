import { axios } from '@/utils/request'


export function listDataPermPage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/listDataPermPage',
    data: parameter
  })
}

export function saveDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/saveDataPerm',
    data: parameter
  })
}

export function updateDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/updateDataPerm',
    data: parameter
  })
}

export function getDataPermById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/getDataPermById',
    data: parameter
  })
}

export function deleteDataPermById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/deleteDataPermById',
    data: parameter
  })
}

export function disableDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/disableDataPerm',
    data: parameter
  })
}

export function enableDataPerm(parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/enableDataPerm',
    data: parameter
  })
}

export function listMenuDataPermValues (parameter) {
  return axios({
    method: 'post',
    url: '/iam/dataPerm/listMenuDataPermValues',
    data: parameter
  })
}