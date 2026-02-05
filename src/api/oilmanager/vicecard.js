import { axios } from '@/utils/request'


export function listVicecardPage (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicecard/listVicecardPage',
    data: parameter
  })
}

export function saveVicecard (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicecard/saveVicecard',
    data: parameter
  })
}

export function updateVicecard (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicecard/updateVicecard',
    data: parameter
  })
}

export function getVicecardById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicecard/getVicecardById',
    data: parameter
  })
}

export function deleteVicecardById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicecard/deleteVicecardById',
    data: parameter
  })
}