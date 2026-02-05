import { axios } from '@/utils/request'


export function listCorpSuperPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpSuper/listCorpSuperPage',
    data: parameter
  })
}

export function saveCorpSuper (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpSuper/saveCorpSuper',
    data: parameter
  })
}

export function updateCorpSuper (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpSuper/updateCorpSuper',
    data: parameter
  })
}

export function getCorpSuperById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpSuper/getCorpSuperById',
    data: parameter
  })
}

export function deleteCorpSuperById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpSuper/deleteCorpSuperById',
    data: parameter
  })
}