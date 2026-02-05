import { axios } from '@/utils/request'

export function listAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listAssginPage',
    data: parameter
  })
}

export function listSceneAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listSceneAssginPage',
    data: parameter
  })
}

export function listHostReceipPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listHostReceipPage',
    data: parameter
  })
}

export function listInvoiceShipAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listInvoiceShipAssginPage',
    data: parameter
  })
}

export function listAppearanceShipAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listAppearanceShipAssginPage',
    data: parameter
  })
}

export function listReceipShipAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listReceipShipAssginPage',
    data: parameter
  })
}

export function listShipAssgin (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listShipAssgin',
    data: parameter
  })
}

export function saveShipAssgin (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/saveShipAssgin',
    data: parameter
  })
}

export function updateShipAssgin (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/updateShipAssgin',
    data: parameter
  })
}

export function getShipAssginById (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/getShipAssginById',
    data: parameter
  })
}

export function deleteShipAssginById (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/deleteShipAssginById',
    data: parameter
  })
}

export function generateShipAssginContractNo (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/generateShipAssginContractNo',
    data: parameter
  })
}

export function addOrDeleteBasket (data, params) {
  return axios({
    method: 'post',
    url: '/operate/assgin/addOrDeleteBasket',
    data: data,
    params: params
  })
}

export function arrivalConfirm (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assginG/arrivalConfirm',
    data: parameter
  })
}

export function receiptConfirm (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/receiptConfirm',
    data: parameter
  })
}

export function receiptUpload (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assginG/receiptUpload',
    data: parameter
  })
}

export function formbalmFinish (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/formbalmFinish',
    data: parameter
  })
}

export function sceneCheck (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/sceneCheck',
    data: parameter
  })
}

export function appearanceCheck (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/appearanceCheck',
    data: parameter
  })
}

export function listTraceShipAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listTraceShipAssginPage',
    data: parameter
  })
}

export function listSettleShipAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listSettleShipAssginPage',
    data: parameter
  })
}

export function listHistoryShipAssginPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listHistoryShipAssginPage',
    data: parameter
  })
}

export function listWaybillreportPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listWaybillreportPage',
    data: parameter
  })
}

export function listnosMoneyreportPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listnosMoneyreportPage',
    data: parameter
  })
}

export function listyesMoneyreportPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listyesMoneyreportPage',
    data: parameter
  })
}

export function listnosWaybillreportPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listnosWaybillreportPage',
    data: parameter
  })
}

export function listyesWaybillreportPage (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/listyesWaybillreportPage',
    data: parameter
  })
}

export function uploadMoneyreport (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/uploadMoneyreport',
    data: parameter
  })
}

export function cancelMoneyreport (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/cancelMoneyreport',
    data: parameter
  })
}

export function uploadWaybillreport (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/uploadWaybillreport',
    data: parameter
  })
}

export function cancelWaybillreport (parameter) {
  return axios({
    method: 'post',
    url: '/operate/assgin/cancelWaybillreport',
    data: parameter
  })
}