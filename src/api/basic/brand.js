import { axios } from '@/utils/request'


export function listBrandPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/brand/listBrandPage',
    data: parameter
  })
}

export function saveBrand (parameter) {
  return axios({
    method: 'post',
    url: '/basic/brand/saveBrand',
    data: parameter
  })
}

export function updateBrand (parameter) {
  return axios({
    method: 'post',
    url: '/basic/brand/updateBrand',
    data: parameter
  })
}

export function getBrandById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/brand/getBrandById',
    data: parameter
  })
}

export function deleteBrandById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/brand/deleteBrandById',
    data: parameter
  })
}

export function listBrandAll () {
  return axios({
    method: 'post',
    url: '/basic/brand/listAll'
  })
}