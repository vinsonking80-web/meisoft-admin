import { axios } from '@/utils/request'


export function listElementPage (parameter) {
  return axios({
    method: 'post',
    url: '/host/element/listElementPage',
    data: parameter
  })
}

export function saveElement (parameter) {
  return axios({
    method: 'post',
    url: '/host/element/saveElement',
    data: parameter
  })
}

export function updateElement (parameter) {
  return axios({
    method: 'post',
    url: '/host/element/updateElement',
    data: parameter
  })
}

export function getElementById (parameter) {
  return axios({
    method: 'post',
    url: '/host/element/getElementById',
    data: parameter
  })
}

export function deleteElementById (parameter) {
  return axios({
    method: 'post',
    url: '/host/element/deleteElementById',
    data: parameter
  })
}

export function disableElement (parameter) {
  return axios({
    method: 'post',
    url: '/host/element/disableElement',
    data: parameter
  })
}

export function enableElement(parameter) {
  return axios({
    method: 'post',
    url: '/host/element/enableElement',
    data: parameter
  })
}