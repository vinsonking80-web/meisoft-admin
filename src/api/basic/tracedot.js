import { axios } from '@/utils/request'


export function listTracedotPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/tracedot/listTracedotPage',
    data: parameter
  })
}

export function saveTracedot (parameter) {
  return axios({
    method: 'post',
    url: '/basic/tracedot/saveTracedot',
    data: parameter
  })
}

export function updateTracedot (parameter) {
  return axios({
    method: 'post',
    url: '/basic/tracedot/updateTracedot',
    data: parameter
  })
}

export function getTracedotById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/tracedot/getTracedotById',
    data: parameter
  })
}

export function deleteTracedotById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/tracedot/deleteTracedotById',
    data: parameter
  })
}

export function listTracedotAll () {
  return axios({
    method: 'post',
    url: '/basic/tracedot/listAll'
  })
}