import { axios } from '@/utils/request'


export function listPygidiumPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pygidium/listPygidiumPage',
    data: parameter
  })
}

export function savePygidium (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pygidium/savePygidium',
    data: parameter
  })
}

export function updatePygidium (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pygidium/updatePygidium',
    data: parameter
  })
}

export function getPygidiumById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pygidium/getPygidiumById',
    data: parameter
  })
}

export function deletePygidiumById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/pygidium/deletePygidiumById',
    data: parameter
  })
}

export function listPygidiumAll () {
  return axios({
    method: 'post',
    url: '/basic/pygidium/listAll'
  })
}