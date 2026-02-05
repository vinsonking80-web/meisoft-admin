import { axios } from '@/utils/request'


export function checkVehicleExist (parameter) {
  return axios({
    method: 'post',
    url: '/sinoiov/checkVehicleExist',
    data: parameter
  })
}

export function checkOwnerByVclNo (parameter) {
  return axios({
    method: 'post',
    url: '/sinoiov/checkOwnerByVclNo',
    data: parameter
  })
}

export function getVehicleRoadLicense (parameter) {
  return axios({
    method: 'post',
    url: '/sinoiov/getVehicleRoadLicense',
    data: parameter
  })
}

export function listTransTimeManage (parameter) {
  return axios({
    method: 'post',
    url: '/sinoiov/listTransTimeManage',
    data: parameter
  })
}