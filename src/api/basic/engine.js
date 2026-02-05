import { axios } from '@/utils/request'


export function listEnginePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/engine/listEnginePage',
    data: parameter
  })
}

export function saveEngine (parameter) {
  return axios({
    method: 'post',
    url: '/basic/engine/saveEngine',
    data: parameter
  })
}

export function updateEngine (parameter) {
  return axios({
    method: 'post',
    url: '/basic/engine/updateEngine',
    data: parameter
  })
}

export function getEngineById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/engine/getEngineById',
    data: parameter
  })
}

export function deleteEngineById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/engine/deleteEngineById',
    data: parameter
  })
}

export function listEngineAll () {
  return axios({
    method: 'post',
    url: '/basic/engine/listAll'
  })
}