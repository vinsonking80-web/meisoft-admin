import { axios } from '@/utils/request'


export function listRoadratePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/roadrate/listRoadratePage',
    data: parameter
  })
}

export function saveRoadrate (parameter) {
  return axios({
    method: 'post',
    url: '/basic/roadrate/saveRoadrate',
    data: parameter
  })
}

export function updateRoadrate (parameter) {
  return axios({
    method: 'post',
    url: '/basic/roadrate/updateRoadrate',
    data: parameter
  })
}

export function getRoadrateById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/roadrate/getRoadrateById',
    params: parameter
  })
}

export function deleteRoadrateById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/roadrate/deleteRoadrateById',
    data: parameter
  })
}

export function listRoadrateAll () {
  return axios({
    method: 'post',
    url: '/basic/roadrate/listAll'
  })
}