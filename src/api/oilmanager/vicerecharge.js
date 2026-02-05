import { axios } from '@/utils/request'


export function listVicerechargePage (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicerecharge/listVicerechargePage',
    data: parameter
  })
}

export function saveVicerecharge (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicerecharge/saveVicerecharge',
    data: parameter
  })
}

export function updateVicerecharge (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicerecharge/updateVicerecharge',
    data: parameter
  })
}

export function getVicerechargeById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicerecharge/getVicerechargeById',
    data: parameter
  })
}

export function deleteVicerechargeById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/vicerecharge/deleteVicerechargeById',
    data: parameter
  })
}