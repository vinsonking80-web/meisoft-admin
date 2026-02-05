import { axios } from '@/utils/request'


export function listPackagePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/package/listPackagePage',
    data: parameter
  })
}

export function savePackage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/package/savePackage',
    data: parameter
  })
}

export function updatePackage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/package/updatePackage',
    data: parameter
  })
}

export function getPackageById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/package/getPackageById',
    data: parameter
  })
}

export function deletePackageById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/package/deletePackageById',
    data: parameter
  })
}

export function listPackageAll () {
  return axios({
    method: 'post',
    url: '/basic/package/listAll'
  })
}