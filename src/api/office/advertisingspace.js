import { axios } from '@/utils/request'


export function listAdvertisingspacePage (parameter) {
  return axios({
    method: 'post',
    url: '/office/advertisingspace/listAdvertisingspacePage',
    data: parameter
  })
}

export function deleteAdvertisingspaceById (parameter) {
  return axios({
    method: 'post',
    url: '/office/advertisingspace/deleteAdvertisingspaceById',
    data: parameter
  })
}

export function saveAdvertisingspace (parameter) {
  return axios({
    method: 'post',
    url: '/office/advertisingspace/saveAdvertisingspace',
    data: parameter
  })
}

export function updateAdvertisingspace (parameter) {
  return axios({
    method: 'post',
    url: '/office/advertisingspace/updateAdvertisingspace',
    data: parameter
  })
}

export function getAdvertisingspaceById (parameter) {
  return axios({
    method: 'post',
    url: '/office/advertisingspace/getAdvertisingspaceById',
    data: parameter
  })
}

export function pushAdvertisingspace (parameter) {
  return axios({
    method: 'post',
    url: '/office/advertisingspace/pushAdvertisingspace',
    data: parameter
  })
}

export function unPushAdvertisingspace (parameter) {
  return axios({
    method: 'post',
    url: '/office/advertisingspace/unPushAdvertisingspace',
    data: parameter
  })
}