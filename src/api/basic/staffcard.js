import { axios } from '@/utils/request'


export function listStaffCardPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staffCard/listStaffCardPage',
    data: parameter
  })
}

export function saveStaffCard (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staffCard/saveStaffCard',
    data: parameter
  })
}

export function updateStaffCard (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staffCard/updateStaffCard',
    data: parameter
  })
}

export function getStaffCardById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staffCard/getStaffCardById',
    data: parameter
  })
}

export function deleteStaffCardById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staffCard/deleteStaffCardById',
    data: parameter
  })
}