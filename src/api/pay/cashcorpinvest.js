import { axios } from '@/utils/request'


export function listCorpinvestPage (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpinvest/listCorpinvestPage',
    data: parameter
  })
}

export function saveCorpinvest (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpinvest/saveCorpinvest',
    data: parameter
  })
}

export function updateCorpinvest (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpinvest/updateCorpinvest',
    data: parameter
  })
}

export function getCorpinvestById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpinvest/getCorpinvestById',
    data: parameter
  })
}

export function deleteCorpinvestById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpinvest/deleteCorpinvestById',
    data: parameter
  })
}