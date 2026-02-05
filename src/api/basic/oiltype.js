import { axios } from '@/utils/request'


export function listOiltypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/oiltype/listOiltypePage',
    data: parameter
  })
}

export function saveOiltype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/oiltype/saveOiltype',
    data: parameter
  })
}

export function updateOiltype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/oiltype/updateOiltype',
    data: parameter
  })
}

export function getOiltypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/oiltype/getOiltypeById',
    data: parameter
  })
}

export function deleteOiltypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/oiltype/deleteOiltypeById',
    data: parameter
  })
}

export function listOiltypeAll () {
  return axios({
    method: 'post',
    url: '/basic/oiltype/listAll'
  })
}