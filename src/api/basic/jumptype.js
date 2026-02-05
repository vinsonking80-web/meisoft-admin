import { axios } from '@/utils/request'


export function listJumptypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/jumptype/listJumptypePage',
    data: parameter
  })
}

export function saveJumptype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/jumptype/saveJumptype',
    data: parameter
  })
}

export function updateJumptype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/jumptype/updateJumptype',
    data: parameter
  })
}

export function getJumptypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/jumptype/getJumptypeById',
    data: parameter
  })
}

export function deleteJumptypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/jumptype/deleteJumptypeById',
    data: parameter
  })
}

export function listJumptypeAll () {
  return axios({
    method: 'post',
    url: '/basic/jumptype/listAll'
  })
}