import { axios } from '@/utils/request'


export function listProcessCategoryPage (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processCategory/listProcessCategoryPage',
    data: parameter
  });
}

export function saveProcessCategory (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processCategory/saveProcessCategory',
    data: parameter
  });
}

export function updateProcessCategory (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processCategory/updateProcessCategory',
    data: parameter
  });
}

export function getProcessCategoryById (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processCategory/getProcessCategoryById',
    data: parameter
  });
}

export function deleteProcessCategoryById (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/processCategory/deleteProcessCategoryById',
    data: parameter
  });
}

export function listProcessCategoryTree () {
  return axios({
    method: 'post',
    url: '/bpm/processCategory/listProcessCategoryTree'
  });
}

export function listProcessCategoryTreeSelect () {
  return axios({
    method: 'post',
    url: '/bpm/processCategory/listProcessCategoryTreeSelect'
  });
}