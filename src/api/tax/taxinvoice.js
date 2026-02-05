import { axios } from '@/utils/request'


export function listTaxinvoicePage (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/listTaxinvoicePage',
    data: parameter
  })
}

export function listTaxinvoiceCheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/listTaxinvoiceCheckPage',
    data: parameter
  })
}

export function listTaxincomePage (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/listTaxincomePage',
    data: parameter
  })
}


export function listTaxreceivePage (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/listTaxreceivePage',
    data: parameter
  })
}

export function saveTaxinvoice (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/saveTaxinvoice',
    data: parameter
  })
}

export function updateTaxinvoice (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/updateTaxinvoice',
    data: parameter
  })
}


export function checkTaxinvoice (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/checkTaxinvoice',
    data: parameter
  })
}

export function incomeTaxinvoice (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/incomeTaxinvoice',
    data: parameter
  })
}


export function receiveTaxinvoice (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/receiveTaxinvoice',
    data: parameter
  })
}

export function getTaxinvoiceById (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/getTaxinvoiceById',
    data: parameter
  })
}

export function deleteTaxinvoiceById (parameter) {
  return axios({
    method: 'post',
    url: '/tax/invoice/deleteTaxinvoiceById',
    data: parameter
  })
}