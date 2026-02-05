import { axios } from '@/utils/request'


export function listCorpPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/listCorpPage',
    data: parameter
  })
}
export function listCorpcheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/listCorpcheckPage',
    data: parameter
  })
}
export function saveCorp (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/saveCorp',
    data: parameter
  })
}

export function updateCorp (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/updateCorp',
    data: parameter
  })
}

export function getCorpById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/getCorpById',
    data: parameter
  })
}

export function deleteCorpById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/deleteCorpById',
    data: parameter
  })
}

export function checkPassCorp (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/checkPassCorp',
    data: parameter
  })
}

export function checkBackCorp (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/checkBackCorp',
    data: parameter
  })
}

export function freezeCorp (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/freezeCorp',
    data: parameter
  })
}

export function unfreezeCorp (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/unfreezeCorp',
    data: parameter
  })
}

export function listSelector (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corp/listSelector',
    params: parameter
  })
}