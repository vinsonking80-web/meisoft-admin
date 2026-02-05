import { axios } from '@/utils/request'

/**
 * login func
 * parameter: {
 *     username: '',
 *     password: '',
 *     remember_me: true,
 *     captcha: '12345'
 * }
 * @param parameter
 * @returns {*}
 */
export function login (parameter) {
  return axios({
    url: '/iam/authenticate/admin/login',
    method: 'post',
    params: parameter
  })
}

export function getInfo () {
  return axios({
    method: 'post',
    url: '/iam/authenticate/admin/user'
  })
}

export function logout () {
  return axios({
    url: '/iam/authenticate/logout',
    method: 'post'
  })
}

export function updatePassword (parameter) {
  return axios({
    method: 'post',
    url: '/iam/authenticate/updatePassword',
    data: parameter
  })
}

export function resetPassword (parameter) {
  return axios({
    method: 'post',
    url: '/iam/authenticate/resetPassword',
    data: parameter
  })
}

export function getCaptcha () {
  return axios({
    method: 'post',
    url: '/iam/authenticate/getCaptcha'
  })
}

export function showCaptcha () {
  return axios({
    method: 'post',
    url: '/iam/authenticate/showCaptcha'
  })
}

export function unLocked (parameter) {
  return axios({
    method: 'post',
    url: '/iam/authenticate/unLocked',
    data: parameter
  })
}