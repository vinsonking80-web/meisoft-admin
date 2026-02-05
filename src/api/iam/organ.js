import { axios } from '@/utils/request'


export function listOrganTreeSelect () {
  return axios({
    method: 'post',
    url: '/iam/organ/listOrganTreeSelect'
  })
}

export function listOrganTree () {
  return axios({
    method: 'post',
    url: '/iam/organ/listOrganTree'
  })
}

export function listOrganPage (parameter) {
  return axios({
    method: 'post',
    url: '/iam/organ/listOrganPage',
    data: parameter
  })
}

export function saveOrgan (parameter) {
  return axios({
    method: 'post',
    url: '/iam/organ/saveOrgan',
    data: parameter
  })
}

export function updateOrgan (parameter) {
  return axios({
    method: 'post',
    url: '/iam/organ/updateOrgan',
    data: parameter
  })
}

export function getOrganById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/organ/getOrganById',
    data: parameter
  })
}

export function deleteOrganById (parameter) {
  return axios({
    method: 'post',
    url: '/iam/organ/deleteOrganById',
    data: parameter
  })
}

//   所属组织机构下拉框选项（iam）
export function listOrgansByParentOrderId (parameter) {
  return axios({
    method: 'post',
    url: '/iam/organ/listOrgansByParentOrderId',
    data: parameter
  })
}