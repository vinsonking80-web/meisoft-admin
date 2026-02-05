import { axios } from '@/utils/request'


export function listStaffinvestPage (parameter) {
  return axios({
    method: 'post',
    url: '/pay/staffinvest/listStaffinvestPage',
    data: parameter
  })
}

export function saveStaffinvest (parameter) {
  return axios({
    method: 'post',
    url: '/pay/staffinvest/saveStaffinvest',
    data: parameter
  })
}

export function updateStaffinvest (parameter) {
  return axios({
    method: 'post',
    url: '/pay/staffinvest/updateStaffinvest',
    data: parameter
  })
}

export function getStaffinvestById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/staffinvest/getStaffinvestById',
    data: parameter
  })
}

export function deleteStaffinvestById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/staffinvest/deleteStaffinvestById',
    data: parameter
  })
}