import { axios } from '@/utils/request'


export function listLeavePage (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/listLeavePage',
    data: parameter
  })
}

export function deleteLeaveById (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/deleteLeaveById',
    data: parameter
  })
}

export function saveLeave (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/saveLeave',
    data: parameter
  })
}

export function submit (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/submit',
    data: parameter
  })
}

export function updateLeave (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/updateLeave',
    data: parameter
  })
}

export function getLeaveById (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/getLeaveById',
    data: parameter
  })
}

export function accept (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/accept',
    data: parameter
  })
}

export function agree (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/agree',
    data: parameter
  })
}

export function disagree (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/disagree',
    data: parameter
  })
}

export function sendBack (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/sendBack',
    data: parameter
  })
}

export function reject (parameter) {
  return axios({
    method: 'post',
    url: '/office/leave/reject',
    data: parameter
  })
}