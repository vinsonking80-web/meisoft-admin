import { axios } from '@/utils/request'


export function listCarPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/listCarPage',
    data: parameter
  })
}

export function listCarcheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/listCarcheckPage',
    data: parameter
  })
}

export function listCarvehiclelicensecheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/listCarvehiclelicensecheckPage',
    data: parameter
  })
}

export function listCaroperationlicensecheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/listCaroperationlicensecheckPage',
    data: parameter
  })
}

export function listCarinsurancepolicycheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/listCarinsurancepolicycheckPage',
    data: parameter
  })
}

export function saveCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/saveCar',
    data: parameter
  })
}

export function updateCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/updateCar',
    data: parameter
  })
}

export function getCarById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/getCarById',
    data: parameter
  })
}

export function deleteCarById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/deleteCarById',
    data: parameter
  })
}

export function checkPassCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/checkPassCar',
    data: parameter
  })
}

export function checkBackCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/checkBackCar',
    data: parameter
  })
}

export function vehiclelicensecheckPassCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/vehiclelicensecheckPassCar',
    data: parameter
  })
}

export function vehiclelicensecheckBackCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/vehiclelicensecheckBackCar',
    data: parameter
  })
}

export function operationlicensecheckPassCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/operationlicensecheckPassCar',
    data: parameter
  })
}

export function operationlicensecheckBackCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/operationlicensecheckBackCar',
    data: parameter
  })
}

export function insurancepolicycheckPassCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/insurancepolicycheckPassCar',
    data: parameter
  })
}

export function insurancepolicycheckBackCar (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/insurancepolicycheckBackCar',
    data: parameter
  })
}

export function listAll () {
  return axios({
    method: 'post',
    url: '/basic/car/listAll'
  })
}

export function listCarTree () {
  return axios({
    method: 'post',
    url: '/basic/car/listCarTree'
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/car/listSelector',
    params: parameter
  })
}