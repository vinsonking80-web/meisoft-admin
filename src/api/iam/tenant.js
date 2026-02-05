import { axios } from '@/utils/request'

export function listTenantPage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/tenant/listTenantPage',
    data: parameter
  })
}

export function saveTenant (parameter) {
  return axios({
    method: 'post',
    url: '/iam/tenant/saveTenant',
    data: parameter
  })
}

export function getTenantById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/tenant/getTenantById',
    data: parameter
  })
}

export function updateTenant (parameter) {
  return axios({
    method: 'post',
    url: '/iam/tenant/updateTenant',
    data: parameter
  })
}

export function deleteTenantById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/tenant/deleteTenantById',
    data: parameter
  })
}

export function listAllTenant () {
  return axios({
    method: 'post',
    url: '/iam/tenant/listAllTenant'
  })
}

export function enableTenant (parameter) {
  return axios({
    method: 'post',
    url: '/iam/tenant/enableTenant',
    data: parameter
  })
}

export function disableTenant (parameter) {
  return axios({
    method: 'post',
    url: '/iam/tenant/disableTenant',
    data: parameter
  })
}