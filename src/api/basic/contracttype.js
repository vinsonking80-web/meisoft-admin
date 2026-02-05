import { axios } from '@/utils/request'


export function listContracttypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/contracttype/listContracttypePage',
    data: parameter
  })
}

export function saveContracttype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/contracttype/saveContracttype',
    data: parameter
  })
}

export function updateContracttype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/contracttype/updateContracttype',
    data: parameter
  })
}

export function getContracttypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/contracttype/getContracttypeById',
    data: parameter
  })
}

export function deleteContracttypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/contracttype/deleteContracttypeById',
    data: parameter
  })
}

export function listContracttypeAll () {
  return axios({
    method: 'post',
    url: '/basic/contracttype/listAll'
  })
}