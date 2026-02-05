import { axios } from '@/utils/request'


export function listNotebookPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/notebook/listNotebookPage',
    data: parameter
  })
}

export function deleteNotebookById (parameter) {
  return axios({
    method: 'post',
    url: '/office/notebook/deleteNotebookById',
    data: parameter
  })
}

export function saveNotebook (parameter) {
  return axios({
    method: 'post',
    url: '/office/notebook/saveNotebook',
    data: parameter
  })
}

export function updateNotebook (parameter) {
  return axios({
    method: 'post',
    url: '/office/notebook/updateNotebook',
    data: parameter
  })
}

export function getNotebookById (parameter) {
  return axios({
    method: 'post',
    url: '/office/notebook/getNotebookById',
    data: parameter
  })
}

export function pushNotebook (parameter) {
  return axios({
    method: 'post',
    url: '/office/notebook/pushNotebook',
    data: parameter
  })
}

export function unPushNotebook (parameter) {
  return axios({
    method: 'post',
    url: '/office/notebook/unPushNotebook',
    data: parameter
  })
}

export function listIndexNotebook () {
  return axios({
    method: 'post',
    url: '/office/notebook/listIndexNotebook'
  })
}