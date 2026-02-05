import { axios } from '@/utils/request'


export function listMaintrechargePage (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintrecharge/listMaintrechargePage',
    data: parameter
  })
}

export function saveMaintrecharge (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintrecharge/saveMaintrecharge',
    data: parameter
  })
}

export function updateMaintrecharge (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintrecharge/updateMaintrecharge',
    data: parameter
  })
}

export function getMaintrechargeById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintrecharge/getMaintrechargeById',
    data: parameter
  })
}

export function deleteMaintrechargeById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintrecharge/deleteMaintrechargeById',
    data: parameter
  })
}