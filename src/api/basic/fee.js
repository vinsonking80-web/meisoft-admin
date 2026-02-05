import { axios } from '@/utils/request'


export function listFeePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/fee/listFeePage',
    data: parameter
  })
}

export function saveFee (parameter) {
  return axios({
    method: 'post',
    url: '/basic/fee/saveFee',
    data: parameter
  })
}

export function updateFee (parameter) {
  return axios({
    method: 'post',
    url: '/basic/fee/updateFee',
    data: parameter
  })
}

export function getFeeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/fee/getFeeById',
    data: parameter
  })
}

export function deleteFeeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/fee/deleteFeeById',
    data: parameter
  })
}

export function listFeeAll () {
  return axios({
    method: 'post',
    url: '/basic/fee/listAll'
  })
}