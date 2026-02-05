import { axios } from '@/utils/request'


export function listNewsPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/news/listNewsPage',
    data: parameter
  })
}

export function deleteNewsById (parameter) {
  return axios({
    method: 'post',
    url: '/office/news/deleteNewsById',
    data: parameter
  })
}

export function saveNews (parameter) {
  return axios({
    method: 'post',
    url: '/office/news/saveNews',
    data: parameter
  })
}

export function updateNews (parameter) {
  return axios({
    method: 'post',
    url: '/office/news/updateNews',
    data: parameter
  })
}

export function getNewsById (parameter) {
  return axios({
    method: 'post',
    url: '/office/news/getNewsById',
    data: parameter
  })
}

export function pushNews (parameter) {
  return axios({
    method: 'post',
    url: '/office/news/pushNews',
    data: parameter
  })
}

export function unPushNews (parameter) {
  return axios({
    method: 'post',
    url: '/office/news/unPushNews',
    data: parameter
  })
}

export function listIndexNews () {
  return axios({
    method: 'post',
    url: '/office/news/listIndexNews'
  })
}