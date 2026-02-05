import { axios } from '@/utils/request'


export function listCarSourcePage (parameter) {
  return axios({
    method: 'post',
    url: '/source/carSource/listCarSourcePage',
    data: parameter
  })
}

export function saveCarSource (parameter) {
  return axios({
    method: 'post',
    url: '/source/carSource/saveCarSource',
    data: parameter
  })
}

export function updateCarSource (parameter) {
  return axios({
    method: 'post',
    url: '/source/carSource/updateCarSource',
    data: parameter
  })
}

export function getCarSourceById (parameter) {
  return axios({
    method: 'post',
    url: '/source/carSource/getCarSourceById',
    data: parameter
  })
}

export function deleteCarSourceById (parameter) {
  return axios({
    method: 'post',
    url: '/source/carSource/deleteCarSourceById',
    data: parameter
  })
}