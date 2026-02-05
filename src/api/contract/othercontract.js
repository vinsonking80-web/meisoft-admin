import { axios } from '@/utils/request'


export function listContractPage (parameter) {
  return axios({
    method: 'post',
    url: '/contract/listContractPage',
    data: parameter
  })
}

export function saveContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/saveContract',
    data: parameter
  })
}

export function updateContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/updateContract',
    data: parameter
  })
}

export function getContractById (parameter) {
  return axios({
    method: 'post',
    url: '/contract/getContractById',
    data: parameter
  })
}

export function deleteContractById (parameter) {
  return axios({
    method: 'post',
    url: '/contract/deleteContractById',
    data: parameter
  })
}
