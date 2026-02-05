import { axios } from '@/utils/request'


export function listGoodsPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/goods/listGoodsPage',
    data: parameter
  })
}

export function saveGoods (parameter) {
  return axios({
    method: 'post',
    url: '/basic/goods/saveGoods',
    data: parameter
  })
}

export function updateGoods (parameter) {
  return axios({
    method: 'post',
    url: '/basic/goods/updateGoods',
    data: parameter
  })
}

export function getGoodsById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/goods/getGoodsById',
    data: parameter
  })
}

export function deleteGoodsById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/goods/deleteGoodsById',
    data: parameter
  })
}

export function listGoodsAll () {
  return axios({
    method: 'post',
    url: '/basic/goods/listAll'
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/goods/listSelector',
    params: parameter
  })
}