import { axios } from '@/utils/request'


export function listBankbranchPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/bankbranch/listBankbranchPage',
    data: parameter
  })
}

export function saveBankbranch (parameter) {
  return axios({
    method: 'post',
    url: '/basic/bankbranch/saveBankbranch',
    data: parameter
  })
}

export function updateBankbranch (parameter) {
  return axios({
    method: 'post',
    url: '/basic/bankbranch/updateBankbranch',
    data: parameter
  })
}

export function getBankbranchById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/bankbranch/getBankbranchById',
    data: parameter
  })
}

export function deleteBankbranchById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/bankbranch/deleteBankbranchById',
    data: parameter
  })
}