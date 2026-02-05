import { axios } from '@/utils/request'


export function listElementPage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/element/listElementPage',
    data: parameter
  })
}

export function saveElement (parameter) {
  return axios({
    method: 'post',
    url: '/iam/element/saveElement',
    data: parameter
  })
}

export function updateElement (parameter) {
  return axios({
    method: 'post',
    url: '/iam/element/updateElement',
    data: parameter
  })
}

export function getElementById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/element/getElementById',
    data: parameter
  })
}

export function deleteElementById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/element/deleteElementById',
    data: parameter
  })
}

export function disableElement (parameter) {
  return axios({
    method: 'post',
    url: '/iam/element/disableElement',
    data: parameter
  })
}

export function enableElement(parameter) {
  return axios({
    method: 'post',
    url: '/iam/element/enableElement',
    data: parameter
  })
}