import { axios } from '@/utils/request'


export function listPursetypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pursetype/listPursetypePage',
    data: parameter
  })
}

export function savePursetype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pursetype/savePursetype',
    data: parameter
  })
}

export function updatePursetype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pursetype/updatePursetype',
    data: parameter
  })
}

export function getPursetypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pursetype/getPursetypeById',
    data: parameter
  })
}

export function deletePursetypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pursetype/deletePursetypeById',
    data: parameter
  })
}

export function listPursetypeAll () {
  return axios({
    method: 'post',
    url: '/basic/pursetype/listAll'
  })
}