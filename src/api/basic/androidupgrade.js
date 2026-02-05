import { axios } from '@/utils/request'


export function listAndroidUpgradePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/androidUpgrade/listAndroidUpgradePage',
    data: parameter
  })
}

export function saveAndroidUpgrade (parameter) {
  return axios({
    method: 'post',
    url: '/basic/androidUpgrade/saveAndroidUpgrade',
    data: parameter
  })
}

export function updateAndroidUpgrade (parameter) {
  return axios({
    method: 'post',
    url: '/basic/androidUpgrade/updateAndroidUpgrade',
    data: parameter
  })
}

export function getAndroidUpgradeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/androidUpgrade/getAndroidUpgradeById',
    data: parameter
  })
}

export function deleteAndroidUpgradeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/androidUpgrade/deleteAndroidUpgradeById',
    data: parameter
  })
}