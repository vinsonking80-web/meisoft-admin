import { axios } from '@/utils/request'


export function listRolePage (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/listRolePage',
    data: parameter
  })
}

export function listAllRole () {
  return axios({
    method: 'post',
    url: '/carrier/role/listAllRole'
  })
}

export function saveRole (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/saveRole',
    data: parameter
  })
}

export function getRoleById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/getRoleById',
    data: parameter
  })
}

export function updateRole (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/updateRole',
    data: parameter
  })
}

export function deleteRoleById (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/deleteRoleById',
    data: parameter
  })
}

export function saveRoleAuth (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/saveRoleAuth',
    data: parameter
  })
}

export function getRoleCheckPerms (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/getRoleCheckPerms',
    data: parameter
  })
}

export function deleteRoleUser (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/deleteRoleUser',
    data: parameter
  })
}

export function saveRoleUser (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/saveRoleUser',
    data: parameter
  })
}

export function listBpmFixStartParticipans (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/listBpmFixStartParticipans',
    data: parameter
  })
}

export function listBpmFixCurrentParticipans (parameter) {
  return axios({
    method: 'post',
    url: '/carrier/role/listBpmFixCurrentParticipans',
    data: parameter
  })
}