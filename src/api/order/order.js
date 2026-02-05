import { axios } from '@/utils/request'


export function listOrderPage (parameter) {
  return axios({
    method: 'post',
    url: '/order/listOrderPage',
    data: parameter
  })
}

export function listAssignPage (parameter) {
  return axios({
    method: 'post',
    url: '/order/listAssignPage',
    data: parameter
  })
}
export function saveOrder (parameter) {
  return axios({
    method: 'post',
    url: '/order/saveOrder',
    data: parameter
  })
}

export function updateOrder (parameter) {
  return axios({
    method: 'post',
    url: '/order/updateOrder',
    data: parameter
  })
}

export function getOrderById (parameter) {
  return axios({
    method: 'post',
    url: '/order/getOrderById',
    data: parameter
  })
}

export function deleteOrderById (parameter) {
  return axios({
    method: 'post',
    url: '/order/deleteOrderById',
    data: parameter
  })
}

export function addOrDeleteBasket (data, params) {
  return axios({
    method: 'post',
    url: '/order/addOrDeleteBasket',
    data: data,
    params: params
  })
}

export function listShipGoodsOrder (parameter) {
  return axios({
    method: 'post',
    url: '/order/listShipGoodsOrder',
    data: parameter
  })
}

export function calculateListShipGoodsOrder (parameter) {
  return axios({
    method: 'post',
    url: '/order/calculateListShipGoodsOrder',
    data: parameter
  })
}

export function lookCar (parameter) {
  return axios({
    method: 'post',
    url: '/order/lookCar',
    data: parameter
  })
}