import { axios } from '@/utils/request'


export function listUserContractPage (parameter) {
  return axios({
    method: 'post',
    url: '/contract/userContract/listUserContractPage',
    data: parameter
  })
}

export function listUserContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/userContract/listUserContract',
    data: parameter
  })
}

export function saveUserContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/userContract/saveUserContract',
    data: parameter
  })
}

export function updateUserContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/userContract/updateUserContract',
    data: parameter
  })
}

export function getUserContractById (parameter) {
  return axios({
    method: 'post',
    url: '/contract/userContract/getUserContractById',
    data: parameter
  })
}

export function deleteUserContractById (parameter) {
  return axios({
    method: 'post',
    url: '/contract/userContract/deleteUserContractById',
    data: parameter
  })
}