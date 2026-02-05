import { axios } from '@/utils/request'


export function listStaffPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/listStaffPage',
    data: parameter
  })
}

export function saveStaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/saveStaff',
    data: parameter
  })
}

export function updateStaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/updateStaff',
    data: parameter
  })
}

export function getStaffById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/getStaffById',
    data: parameter
  })
}

export function deleteStaffById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/deleteStaffById',
    data: parameter
  })
}


export function freezeStaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/freezeStaff',
    data: parameter
  })
}

export function unfreezeStaff (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/unfreezeStaff',
    data: parameter
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/staff/listSelector',
    params: parameter
  })
}