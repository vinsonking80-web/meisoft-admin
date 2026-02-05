import { axios } from '@/utils/request'


export function listClientPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/client/listClientPage',
    data: parameter
  })
}

export function saveClient (parameter) {
  return axios({
    method: 'post',
    url: '/basic/client/saveClient',
    data: parameter
  })
}

export function updateClient (parameter) {
  return axios({
    method: 'post',
    url: '/basic/client/updateClient',
    data: parameter
  })
}

export function getClientById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/client/getClientById',
    data: parameter
  })
}

export function deleteClientById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/client/deleteClientById',
    data: parameter
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/client/listSelector',
    params: parameter
  })
}