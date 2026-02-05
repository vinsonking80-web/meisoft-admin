import { axios } from '@/utils/request'


export function listServicePage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/service/listServicePage',
    data: parameter
  })
}

export function saveService (parameter) {
  return axios({
    method: 'post',
    url: '/iam/service/saveService',
    data: parameter
  })
}

export function updateService (parameter) {
  return axios({
    method: 'post',
    url: '/iam/service/updateService',
    data: parameter
  })
}

export function getServiceById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/service/getServiceById',
    data: parameter
  })
}

export function deleteServiceById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/service/deleteServiceById',
    data: parameter
  })
}