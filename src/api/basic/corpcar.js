import { axios } from '@/utils/request'


export function listCorpCarPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCar/listCorpCarPage',
    data: parameter
  })
}

export function saveCorpCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCar/saveCorpCar',
    data: parameter
  })
}

export function updateCorpCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCar/updateCorpCar',
    data: parameter
  })
}

export function getCorpCarById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCar/getCorpCarById',
    data: parameter
  })
}

export function deleteCorpCarById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpCar/deleteCorpCarById',
    data: parameter
  })
}