import { axios } from '@/utils/request'


export function listDriverPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/listDriverPage',
    data: parameter
  })
}

export function listDrivercheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/listDrivercheckPage',
    data: parameter
  })
}

export function listDriveridentitycheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/listDriveridentitycheckPage',
    data: parameter
  })
}

export function listDriverlicensecheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/listDriverlicensecheckPage',
    data: parameter
  })
}

export function saveDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/saveDriver',
    data: parameter
  })
}

export function updateDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/updateDriver',
    data: parameter
  })
}

export function checkPassDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/checkPassDriver',
    data: parameter
  })
}

export function checkBackDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/checkBackDriver',
    data: parameter
  })
}

export function identitycheckPassDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/identitycheckPassDriver',
    data: parameter
  })
}

export function identitycheckBackDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/identitycheckBackDriver',
    data: parameter
  })
}


export function licensecheckPassDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/licensecheckPassDriver',
    data: parameter
  })
}

export function licensecheckBackDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/licensecheckBackDriver',
    data: parameter
  })
}

export function getDriverById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/getDriverById',
    data: parameter
  })
}

export function deleteDriverById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/deleteDriverById',
    data: parameter
  })
}


export function freezeDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/freezeDriver',
    data: parameter
  })
}

export function unfreezeDriver (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/unfreezeDriver',
    data: parameter
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/driver/listSelector',
    params: parameter
  })
}