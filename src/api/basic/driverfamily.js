import { axios } from '@/utils/request'


export function listDriverFamilyPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverfamily/listDriverFamilyPage',
    data: parameter
  })
}

export function saveDriverFamily (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverfamily/saveDriverFamily',
    data: parameter
  })
}

export function updateDriverFamily (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverfamily/updateDriverFamily',
    data: parameter
  })
}

export function getDriverFamilyById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverfamily/getDriverFamilyById',
    data: parameter
  })
}

export function deleteDriverFamilyById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driverfamily/deleteDriverFamilyById',
    data: parameter
  })
}