import { axios } from '@/utils/request'


export function listBanktypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/banktype/listBanktypePage',
    data: parameter
  })
}

export function saveBanktype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/banktype/saveBanktype',
    data: parameter
  })
}

export function updateBanktype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/banktype/updateBanktype',
    data: parameter
  })
}

export function getBanktypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/banktype/getBanktypeById',
    data: parameter
  })
}

export function deleteBanktypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/banktype/deleteBanktypeById',
    data: parameter
  })
}

export function listBanktypeAll () {
  return axios({
    method: 'post',
    url: '/basic/banktype/listAll'
  })
}