import { axios } from '@/utils/request'


export function listShipGoodsOrderTracePage (parameter) {
  return axios({
    method: 'post',
    url: '/order/shipGoodsOrderTrace/listShipGoodsOrderTracePage',
    data: parameter
  })
}

export function saveShipGoodsOrderTrace (parameter) {
  return axios({
    method: 'post',
    url: '/order/shipGoodsOrderTrace/saveShipGoodsOrderTrace',
    data: parameter
  })
}

export function updateShipGoodsOrderTrace (parameter) {
  return axios({
    method: 'post',
    url: '/order/shipGoodsOrderTrace/updateShipGoodsOrderTrace',
    data: parameter
  })
}

export function getAddtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/order/shipGoodsOrderTrace/getShipGoodsOrderTraceById',
    data: parameter
  })
}

export function deleteAddtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/order/shipGoodsOrderTrace/deleteShipGoodsOrderTraceById',
    data: parameter
  })
}