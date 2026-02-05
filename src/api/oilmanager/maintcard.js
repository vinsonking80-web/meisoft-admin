import { axios } from '@/utils/request'


export function listMaintcardPage (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintcard/listMaintcardPage',
    data: parameter
  })
}

export function saveMaintcard (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintcard/saveMaintcard',
    data: parameter
  })
}

export function updateMaintcard (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintcard/updateMaintcard',
    data: parameter
  })
}

export function getMaintcardById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintcard/getMaintcardById',
    data: parameter
  })
}

export function deleteMaintcardById (parameter) {
  return axios({
    method: 'post',
    url: '/oilmanager/maintcard/deleteMaintcardById',
    data: parameter
  })
}

export function listMaintcardAll () {
    return axios({
      method: 'post',
      url: '/oilmanager/maintcard/listAll'
    })
}
