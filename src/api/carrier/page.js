import { axios } from '@/utils/request'


export function listPagePage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/page/listPagePage',
    data: parameter
  })
}

export function savePage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/page/savePage',
    data: parameter
  })
}

export function updatePage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/page/updatePage',
    data: parameter
  })
}

export function getPageById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/page/getPageById',
    data: parameter
  })
}

export function deletePageById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/page/deletePageById',
    data: parameter
  })
}

export function disablePage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/page/disablePage',
    data: parameter
  })
}

export function enablePage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/page/enablePage',
    data: parameter
  })
}