import { axios } from '@/utils/request'


export function listCorpCreditPage (parameter) {
  return axios({
    method: 'post',
    url: '/credit/corpCredit/listCorpCreditPage',
    data: parameter
  })
}

export function saveCorpCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/corpCredit/saveCorpCredit',
    data: parameter
  })
}

export function updateCorpCredit (parameter) {
  return axios({
    method: 'post',
    url: '/credit/corpCredit/updateCorpCredit',
    data: parameter
  })
}

export function getCorpCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/corpCredit/getCorpCreditById',
    data: parameter
  })
}

export function deleteCorpCreditById (parameter) {
  return axios({
    method: 'post',
    url: '/credit/corpCredit/deleteCorpCreditById',
    data: parameter
  })
}
