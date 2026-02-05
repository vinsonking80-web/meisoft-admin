import { axios } from '@/utils/request'


export function listRolePage (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/listRolePage',
    data: parameter
  })
}

export function listAllRole () {
  return axios({
    method: 'post',
    url: '/host/role/listAllRole'
  })
}

export function saveRole (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/saveRole',
    data: parameter
  })
}

export function getRoleById (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/getRoleById',
    data: parameter
  })
}

export function updateRole (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/updateRole',
    data: parameter
  })
}

export function deleteRoleById (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/deleteRoleById',
    data: parameter
  })
}

export function saveRoleAuth (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/saveRoleAuth',
    data: parameter
  })
}

export function getRoleCheckPerms (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/getRoleCheckPerms',
    data: parameter
  })
}

export function deleteRoleUser (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/deleteRoleUser',
    data: parameter
  })
}

export function saveRoleUser (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/saveRoleUser',
    data: parameter
  })
}

export function listBpmFixStartParticipans (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/listBpmFixStartParticipans',
    data: parameter
  })
}

export function listBpmFixCurrentParticipans (parameter) {
  return axios({
    method: 'post',
    url: '/host/role/listBpmFixCurrentParticipans',
    data: parameter
  })
}