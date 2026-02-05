import { axios } from '@/utils/request'


export function listDataPermPage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/listDataPermPage',
    data: parameter
  })
}

export function saveDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/saveDataPerm',
    data: parameter
  })
}

export function updateDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/updateDataPerm',
    data: parameter
  })
}

export function getDataPermById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/getDataPermById',
    data: parameter
  })
}

export function deleteDataPermById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/deleteDataPermById',
    data: parameter
  })
}

export function disableDataPerm (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/disableDataPerm',
    data: parameter
  })
}

export function enableDataPerm(parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/enableDataPerm',
    data: parameter
  })
}

export function listMenuDataPermValues (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/dataPerm/listMenuDataPermValues',
    data: parameter
  })
}