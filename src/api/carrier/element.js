import { axios } from '@/utils/request'


export function listElementPage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/element/listElementPage',
    data: parameter
  })
}

export function saveElement (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/element/saveElement',
    data: parameter
  })
}

export function updateElement (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/element/updateElement',
    data: parameter
  })
}

export function getElementById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/element/getElementById',
    data: parameter
  })
}

export function deleteElementById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/element/deleteElementById',
    data: parameter
  })
}

export function disableElement (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/element/disableElement',
    data: parameter
  })
}

export function enableElement(parameter) {
  return axios({
    method: 'post',
    url: '/carrier/element/enableElement',
    data: parameter
  })
}