import { axios } from '@/utils/request'


export function listLeavetypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/leavetype/listLeavetypePage',
    data: parameter
  })
}

export function saveLeavetype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/leavetype/saveLeavetype',
    data: parameter
  })
}

export function updateLeavetype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/leavetype/updateLeavetype',
    data: parameter
  })
}

export function getLeavetypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/leavetype/getLeavetypeById',
    data: parameter
  })
}

export function deleteLeavetypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/leavetype/deleteLeavetypeById',
    data: parameter
  })
}

export function listLeavetypeAll () {
  return axios({
    method: 'post',
    url: '/basic/leavetype/listAll'
  })
}