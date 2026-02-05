import { axios } from '@/utils/request'


export function listMenuTree (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/listMenuTree'
  })
}

export function listFuncPermsTree (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/listFuncPermsTree'
  })
}

export function listOneOrTwoMenuTreeSelect (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/listOneOrTwoMenuTreeSelect'
  })
}

export function listMenuTreeSelect (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/listMenuTreeSelect'
  })
}

export function listMenuPage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/listMenuPage',
    data: parameter
  })
}

export function saveMenu (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/saveMenu',
    data: parameter
  })
}

export function updateMenu (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/updateMenu',
    data: parameter
  })
}

export function getMenuById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/getMenuById',
    data: parameter
  })
}

export function deleteMenuById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/deleteMenuById',
    data: parameter
  })
}

export function disableMenu (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/disableMenu',
    data: parameter
  })
}

export function enableMenu (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/menu/enableMenu',
    data: parameter
  })
}