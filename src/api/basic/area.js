'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/2/13
 * Time: 10:50
 * Desc:
 */


import { axios } from '@/utils/request'

// 省市区级联查询，省级传0
export function listAreaByParentId (parameter='0') {
  return axios({
    method: 'post',
    url: '/basic/area/listAreaByParentId',
    data: parameter
  })
}

// 省市区树查询
export function listAreaTree (parameter='0') {
  return axios({
    method: 'post',
    url: '/basic/area/listAreaTree',
    data: parameter
  })
}

export function listAreaPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/area/listAreaPage',
    data: parameter
  })
}

export function listAllAreaTree () {
  return axios({
    method: 'post',
    url: '/basic/area/listAllAreaTree'
  })
}

export function syncAMapArea () {
  return axios({
    method: 'post',
    url: '/basic/area/syncAMapArea'
  })
}

export function updateArea (parameter) {
  return axios({
    method: 'post',
    url: '/basic/area/updateArea',
    data: parameter
  })
}

export function getAreaById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/area/getAreaById',
    data: parameter
  })
}