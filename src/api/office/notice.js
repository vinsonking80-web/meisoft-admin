import { axios } from '@/utils/request'


export function listNoticePage (parameter) {
  return axios({
    method: 'post',
    url: '/office/notice/listNoticePage',
    data: parameter
  })
}

export function deleteNoticeById (parameter) {
  return axios({
    method: 'post',
    url: '/office/notice/deleteNoticeById',
    data: parameter
  })
}

export function saveNotice (parameter) {
  return axios({
    method: 'post',
    url: '/office/notice/saveNotice',
    data: parameter
  })
}

export function updateNotice (parameter) {
  return axios({
    method: 'post',
    url: '/office/notice/updateNotice',
    data: parameter
  })
}

export function getNoticeById (parameter) {
  return axios({
    method: 'post',
    url: '/office/notice/getNoticeById',
    data: parameter
  })
}

export function pushNotice (parameter) {
  return axios({
    method: 'post',
    url: '/office/notice/pushNotice',
    data: parameter
  })
}

export function unPushNotice (parameter) {
  return axios({
    method: 'post',
    url: '/office/notice/unPushNotice',
    data: parameter
  })
}

export function listIndexNotice () {
  return axios({
    method: 'post',
    url: '/office/notice/listIndexNotice'
  })
}