import { axios } from '@/utils/request'


export function listPayStylePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/payStyle/listPayStylePage',
    data: parameter
  })
}

export function savePayStyle (parameter) {
  return axios({
    method: 'post',
    url: '/basic/payStyle/savePayStyle',
    data: parameter
  })
}

export function updatePayStyle (parameter) {
  return axios({
    method: 'post',
    url: '/basic/payStyle/updatePayStyle',
    data: parameter
  })
}

export function getPayStyleById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/payStyle/getPayStyleById',
    data: parameter
  })
}

export function deletePayStyleById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/payStyle/deletePayStyleById',
    data: parameter
  })
}

export function listPayStyleAll () {
  return axios({
    method: 'post',
    url: '/basic/payStyle/listAll'
  })
}