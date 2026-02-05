import { axios } from '@/utils/request'


export function listPagePage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/page/listPagePage',
    data: parameter
  })
}

export function savePage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/page/savePage',
    data: parameter
  })
}

export function updatePage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/page/updatePage',
    data: parameter
  })
}

export function getPageById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/page/getPageById',
    data: parameter
  })
}

export function deletePageById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/page/deletePageById',
    data: parameter
  })
}

export function disablePage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/page/disablePage',
    data: parameter
  })
}

export function enablePage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/page/enablePage',
    data: parameter
  })
}