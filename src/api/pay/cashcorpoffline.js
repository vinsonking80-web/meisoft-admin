import { axios } from '@/utils/request'


export function listCorpofflinePage (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpoffline/listCorpofflinePage',
    data: parameter
  })
}

export function saveCorpoffline (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpoffline/saveCorpoffline',
    data: parameter
  })
}

export function updateCorpoffline (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpoffline/updateCorpoffline',
    data: parameter
  })
}

export function getCorpofflineById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpoffline/getCorpofflineById',
    data: parameter
  })
}

export function deleteCorpofflineById (parameter) {
  return axios({
    method: 'post',
    url: '/pay/corpoffline/deleteCorpofflineById',
    data: parameter
  })
}