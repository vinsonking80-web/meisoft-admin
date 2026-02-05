import { axios } from '@/utils/request'


export function listCarCreditPage (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carCredit/listCarCreditPage',
    data: parameter
  })
}

export function saveCarCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carCredit/saveCarCredit',
    data: parameter
  })
}

export function updateCarCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carCredit/updateCarCredit',
    data: parameter
  })
}

export function getCarCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carCredit/getCarCreditById',
    data: parameter
  })
}

export function deleteCarCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/carCredit/deleteCarCreditById',
    data: parameter
  })
}
