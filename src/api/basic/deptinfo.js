import { axios } from '@/utils/request'


export function listDepartmentPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/department/listDepartmentPage',
    data: parameter
  })
}

export function saveDepartment (parameter) {
  return axios({
    method: 'post',
    url: '/basic/department/saveDepartment',
    data: parameter
  })
}

export function updateDepartment (parameter) {
  return axios({
    method: 'post',
    url: '/basic/department/updateDepartment',
    data: parameter
  })
}

export function getDepartmentById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/department/getDepartmentById',
    data: parameter
  })
}

export function deleteDepartmentById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/department/deleteDepartmentById',
    data: parameter
  })
}

export function listDepartment (parameter) {
  return axios({
    method: 'post',
    url: '/basic/department/listDepartment',
    data: parameter
  })
}