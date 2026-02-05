import { axios } from '@/utils/request'


export function listShipGoodsSourcePage (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/listShipGoodsSourcePage',
    data: parameter
  })
}

export function saveShipGoodsSource (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/saveShipGoodsSource',
    data: parameter
  })
}

export function updateShipGoodsSource (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/updateShipGoodsSource',
    data: parameter
  })
}

export function getShipGoodsSourceById (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/getShipGoodsSourceById',
    data: parameter
  })
}

export function deleteShipGoodsSourceById (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/deleteShipGoodsSourceById',
    data: parameter
  })
}

export function listShipGoodsSourceCheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/listShipGoodsSourceCheckPage',
    data: parameter
  })
}

export function checkPassSource (parameter) {
    return axios({
      method: 'post',
      url: '/lobby/shipGoodsSource/checkPassSource',
      data: parameter
    })
}

export function checkBackSource (parameter) {
    return axios({
      method: 'post',
      url: '/lobby/shipGoodsSource/checkBackSource',
      data: parameter
    })
}

export function listShipGoodsSourceAssignPage (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/listShipGoodsSourceAssignPage',
    data: parameter
  })
}

export function assignPassSource (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/assignPassSource',
    data: parameter
  })
}
export function listShipGoodsSourceLobbyPage (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/listShipGoodsSourceLobbyPage',
    data: parameter
  })
}

export function listShipGoodsSourcePricePage (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSourcePrice/listShipGoodsSourcePricePage',
    data: parameter
  })
}

export function saveShipGoodsSourcePrice (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSourcePrice/saveShipGoodsSourcePrice',
    data: parameter
  })
}

export function updateShipGoodsSourcePriceDeal (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSourcePrice/updateShipGoodsSourcePriceDeal',
    data: parameter
  })
}


export function exportShipGoodsSource (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipGoodsSource/exportShipGoodsSource',
    data: parameter,
    responseType: 'arraybuffer'
  })
}