import { axios } from '@/utils/request'

export function listUserPage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/listUserPage',
    data: parameter
  })
}

export function saveUser (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/saveUser',
    data: parameter
  })
}

export function getUserById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/getUserById',
    params: parameter
  })
}

export function updateUser (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/updateUser',
    data: parameter
  })
}

export function deleteUserById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/deleteUserById',
    params: parameter
  })
}

export function disableUser (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/disableUser',
    params: parameter
  })
}

export function enableUser (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/enableUser',
    params: parameter
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/iam/user/listSelector',
    params: parameter
  })
}