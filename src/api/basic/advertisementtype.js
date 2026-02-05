import { axios } from '@/utils/request'


export function listAdvertisementtypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/advertisementtype/listAdvertisementtypePage',
    data: parameter
  })
}

export function saveAdvertisementtype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/advertisementtype/saveAdvertisementtype',
    data: parameter
  })
}

export function updateAdvertisementtype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/advertisementtype/updateAdvertisementtype',
    data: parameter
  })
}

export function getAdvertisementtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/advertisementtype/getAdvertisementtypeById',
    data: parameter
  })
}

export function deleteAdvertisementtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/advertisementtype/deleteAdvertisementtypeById',
    data: parameter
  })
}

export function listAdvertisementtypeAll () {
  return axios({
    method: 'post',
    url: '/basic/advertisementtype/listAll'
  })
}