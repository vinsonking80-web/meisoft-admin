import { axios } from '@/utils/request'


export function listCorpCardPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCard/listCorpCardPage',
    data: parameter
  })
}

export function saveCorpCard (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCard/saveCorpCard',
    data: parameter
  })
}

export function updateCorpCard (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCard/updateCorpCard',
    data: parameter
  })
}

export function getCorpCardById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCard/getCorpCardById',
    data: parameter
  })
}

export function deleteCorpCardById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCard/deleteCorpCardById',
    data: parameter
  })
}