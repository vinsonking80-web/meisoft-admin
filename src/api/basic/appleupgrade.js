import { axios } from '@/utils/request'


export function listAppleUpgradePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/appleUpgrade/listAppleUpgradePage',
    data: parameter
  })
}

export function saveAppleUpgrade (parameter) {
  return axios({
    method: 'post',
    url: '/basic/appleUpgrade/saveAppleUpgrade',
    data: parameter
  })
}

export function updateAppleUpgrade (parameter) {
  return axios({
    method: 'post',
    url: '/basic/appleUpgrade/updateAppleUpgrade',
    data: parameter
  })
}

export function getAppleUpgradeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/appleUpgrade/getAppleUpgradeById',
    data: parameter
  })
}

export function deleteAppleUpgradeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/appleUpgrade/deleteAppleUpgradeById',
    data: parameter
  })
}