import { axios } from '@/utils/request'


export function listMenuTree (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/listMenuTree'
  })
}

export function listFuncPermsTree (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/listFuncPermsTree'
  })
}

export function listOneOrTwoMenuTreeSelect (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/listOneOrTwoMenuTreeSelect'
  })
}

export function listMenuTreeSelect (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/listMenuTreeSelect'
  })
}

export function listMenuPage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/listMenuPage',
    data: parameter
  })
}

export function saveMenu (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/saveMenu',
    data: parameter
  })
}

export function updateMenu (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/updateMenu',
    data: parameter
  })
}

export function getMenuById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/getMenuById',
    data: parameter
  })
}

export function deleteMenuById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/deleteMenuById',
    data: parameter
  })
}

export function disableMenu (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/disableMenu',
    data: parameter
  })
}

export function enableMenu (parameter) {
  return axios({
    method: 'post',
    url: '/iam/menu/enableMenu',
    data: parameter
  })
}