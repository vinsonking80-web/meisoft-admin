import { axios } from '@/utils/request'


export function listSettaxPage (parameter) {
  return axios({
    method: 'post',
    url: '/tax/settax/listSettaxPage',
    data: parameter
  })
}

export function saveSettax (parameter) {
  return axios({
    method: 'post',
    url: '/tax/settax/saveSettax',
    data: parameter
  })
}

export function updateSettax (parameter) {
  return axios({
    method: 'post',
    url: '/tax/settax/updateSettax',
    data: parameter
  })
}

export function getSettaxById (parameter) {
  return axios({
    method: 'post',
    url: '/tax/settax/getSettaxById',
    data: parameter
  })
}

export function deleteSettaxById (parameter) {
  return axios({
    method: 'post',
    url: '/tax/settax/deleteSettaxById',
    data: parameter
  })
}