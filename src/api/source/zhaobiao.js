import { axios } from '@/utils/request'


export function listShipZhaobiaoPage (parameter) {
  return axios({
    method: 'post',
    url: '/lobby/shipZhaobiao/listShipZhaobiaoPage',
    data: parameter
  })
}