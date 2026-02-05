import { axios } from '@/utils/request'


export function listCorpInvoicePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpInvoice/listCorpInvoicePage',
    data: parameter
  })
}

export function saveCorpInvoice (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpInvoice/saveCorpInvoice',
    data: parameter
  })
}

export function updateCorpInvoice (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpInvoice/updateCorpInvoice',
    data: parameter
  })
}

export function getCorpInvoiceById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpInvoice/getCorpInvoiceById',
    data: parameter
  })
}

export function deleteCorpInvoiceById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/corpInvoice/deleteCorpInvoiceById',
    data: parameter
  })
}