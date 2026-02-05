import { axios } from '@/utils/request'


export function listOrdertypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/ordertype/listOrdertypePage',
    data: parameter
  })
}

export function saveOrdertype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/ordertype/saveOrdertype',
    data: parameter
  })
}

export function updateOrdertype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/ordertype/updateOrdertype',
    data: parameter
  })
}

export function getOrdertypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/ordertype/getOrdertypeById',
    data: parameter
  })
}

export function deleteOrdertypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/ordertype/deleteOrdertypeById',
    data: parameter
  })
}

export function listOrdertypeAll () {
  return axios({
    method: 'post',
    url: '/basic/ordertype/listAll'
  })
}