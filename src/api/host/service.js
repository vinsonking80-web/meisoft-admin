import { axios } from '@/utils/request'


export function listServicePage (parameter) {
  return axios({
    method: 'post',
    url: '/host/service/listServicePage',
    data: parameter
  })
}

export function saveService (parameter) {
  return axios({
    method: 'post',
    url: '/host/service/saveService',
    data: parameter
  })
}

export function updateService (parameter) {
  return axios({
    method: 'post',
    url: '/host/service/updateService',
    data: parameter
  })
}

export function getServiceById (parameter) {
  return axios({
    method: 'post',
    url: '/host/service/getServiceById',
    data: parameter
  })
}

export function deleteServiceById (parameter) {
  return axios({
    method: 'post',
    url: '/host/service/deleteServiceById',
    data: parameter
  })
}