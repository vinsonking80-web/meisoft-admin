import { axios } from '@/utils/request'


export function listCallcenterPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/callcenter/listCallcenterPage',
    data: parameter
  })
}

export function saveCallcenter (parameter) {
  return axios({
    method: 'post',
    url: '/basic/callcenter/saveCallcenter',
    data: parameter
  })
}

export function updateCallcenter (parameter) {
  return axios({
    method: 'post',
    url: '/basic/callcenter/updateCallcenter',
    data: parameter
  })
}

export function getCallcenterById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/callcenter/getCallcenterById',
    data: parameter
  })
}

export function deleteCallcenterById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/callcenter/deleteCallcenterById',
    data: parameter
  })
}

export function listCallcenterAll () {
  return axios({
    method: 'post',
    url: '/basic/callcenter/listAll'
  })
}