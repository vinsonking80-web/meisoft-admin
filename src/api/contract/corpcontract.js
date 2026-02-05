import { axios } from '@/utils/request'


export function listCorpContractPage (parameter) {
  return axios({
    method: 'post',
    url: '/contract/corpContract/listCorpContractPage',
    data: parameter
  })
}

export function listCorpContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/corpContract/listCorpContract',
    data: parameter
  })
}

export function saveCorpContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/corpContract/saveCorpContract',
    data: parameter
  })
}

export function updateCorpContract (parameter) {
  return axios({
    method: 'post',
    url: '/contract/corpContract/updateCorpContract',
    data: parameter
  })
}

export function getCorpContractById (parameter) {
  return axios({
    method: 'post',
    url: '/contract/corpContract/getCorpContractById',
    data: parameter
  })
}

export function deleteCorpContractById (parameter) {
  return axios({
    method: 'post',
    url: '/contract/corpContract/deleteCorpContractById',
    data: parameter
  })
}
