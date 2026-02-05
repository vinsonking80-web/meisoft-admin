import { axios } from '@/utils/request'


export function listLegalnoticesPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/legalnotices/listLegalnoticesPage',
    data: parameter
  })
}

export function saveLegalnotices (parameter) {
  return axios({
    method: 'post',
    url: '/basic/legalnotices/saveLegalnotices',
    data: parameter
  })
}

export function updateLegalnotices (parameter) {
  return axios({
    method: 'post',
    url: '/basic/legalnotices/updateLegalnotices',
    data: parameter
  })
}

export function getLegalnoticesById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/legalnotices/getLegalnoticesById',
    data: parameter
  })
}

export function deleteLegalnoticesById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/legalnotices/deleteLegalnoticesById',
    data: parameter
  })
}

export function listLegalnoticesAll () {
  return axios({
    method: 'post',
    url: '/basic/legalnotices/listAll'
  })
}