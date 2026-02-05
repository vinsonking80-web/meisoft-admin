import { axios } from '@/utils/request'

// 运输节点服务
export function listTransTimeManage (parameter) {
  return axios({
    method: 'post',
    url: '/sinoiov/listTransTimeManage',
    data: parameter
  })
}

// 运输行程服务
export function listRouterPath (parameter) {
  return axios({
    method: 'post',
    url: '/sinoiov/listRouterPath',
    data: parameter
  })
}