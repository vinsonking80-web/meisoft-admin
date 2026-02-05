import { axios } from '@/utils/request'

// 接口字段详情列表
export function listApiFields (parameter) {
  return axios({
    method: 'post',
    url: '/iam/apiField/listApiFields',
    params: parameter
  })
}

// 微服务列表
export function listApiServices (parameter) {
  return axios({
    method: 'post',
    url: '/iam/apiField/listApiServices',
    data: parameter
  })
}