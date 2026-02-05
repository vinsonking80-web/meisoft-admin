import { axios } from '@/utils/request'


export function downloadTemplate (parameter) {
  return axios({
    method: 'post',
    url: '/easyexcel/download',
    params: parameter,
    responseType: 'arraybuffer'
  })
}

export function exportExcel (datas, parameter) {
  return axios({
    method: 'post',
    url: '/easyexcel/exportExcel',
    data: datas,
    params: parameter,
    responseType: 'arraybuffer'
  })
}

export function exportExcelByTemplate (datas, parameter) {
  return axios({
    method: 'post',
    url: '/easyexcel/exportTemplate',
    data: datas,
    params: parameter,
    responseType: 'arraybuffer'
  })
}