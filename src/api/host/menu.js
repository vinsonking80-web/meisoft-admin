import { axios } from '@/utils/request'


export function listMenuTree (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/listMenuTree'
  })
}

export function listFuncPermsTree (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/listFuncPermsTree'
  })
}

export function listOneOrTwoMenuTreeSelect (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/listOneOrTwoMenuTreeSelect'
  })
}

export function listMenuTreeSelect (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/listMenuTreeSelect'
  })
}

export function listMenuPage (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/listMenuPage',
    data: parameter
  })
}

export function saveMenu (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/saveMenu',
    data: parameter
  })
}

export function updateMenu (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/updateMenu',
    data: parameter
  })
}

export function getMenuById (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/getMenuById',
    data: parameter
  })
}

export function deleteMenuById (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/deleteMenuById',
    data: parameter
  })
}

export function disableMenu (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/disableMenu',
    data: parameter
  })
}

export function enableMenu (parameter) {
  return axios({
    method: 'post',
    url: '/host/menu/enableMenu',
    data: parameter
  })
}