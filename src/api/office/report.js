import { axios } from '@/utils/request'


export function listReportPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/report/listReportPage',
    data: parameter
  })
}

export function deleteReportById (parameter) {
  return axios({
    method: 'post',
    url: '/office/report/deleteReportById',
    data: parameter
  })
}

export function saveReport (parameter) {
  return axios({
    method: 'post',
    url: '/office/report/saveReport',
    data: parameter
  })
}

export function updateReport (parameter) {
  return axios({
    method: 'post',
    url: '/office/report/updateReport',
    data: parameter
  })
}

export function getReportById (parameter) {
  return axios({
    method: 'post',
    url: '/office/report/getReportById',
    data: parameter
  })
}

export function pushReport (parameter) {
  return axios({
    method: 'post',
    url: '/office/report/pushReport',
    data: parameter
  })
}

export function unPushReport (parameter) {
  return axios({
    method: 'post',
    url: '/office/report/unPushReport',
    data: parameter
  })
}

export function listIndexReport () {
  return axios({
    method: 'post',
    url: '/office/report/listIndexReport'
  })
}