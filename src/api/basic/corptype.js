import { axios } from '@/utils/request'


export function listCorpTypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpType/listCorpTypePage',
    data: parameter
  })
}

export function saveCorpType (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpType/saveCorpType',
    data: parameter
  })
}

export function updateCorpType (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpType/updateCorpType',
    data: parameter
  })
}

export function getCorpTypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpType/getCorpTypeById',
    data: parameter
  })
}

export function deleteCorpTypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpType/deleteCorpTypeById',
    data: parameter
  })
}

export function listCorpTypeAll () {
  return axios({
    method: 'post',
    url: '/basic/corpType/listAll'
  })
}