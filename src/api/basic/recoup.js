import { axios } from '@/utils/request'


export function listRecoupPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/recoup/listRecoupPage',
    data: parameter
  })
}

export function saveRecoup (parameter) {
  return axios({
    method: 'post',
    url: '/basic/recoup/saveRecoup',
    data: parameter
  })
}

export function updateRecoup (parameter) {
  return axios({
    method: 'post',
    url: '/basic/recoup/updateRecoup',
    data: parameter
  })
}

export function getRecoupById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/recoup/getRecoupById',
    data: parameter
  })
}

export function deleteRecoupById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/recoup/deleteRecoupById',
    data: parameter
  })
}

export function listRecoupAll () {
  return axios({
    method: 'post',
    url: '/basic/recoup/listAll'
  })
}