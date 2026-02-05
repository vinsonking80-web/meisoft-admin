import Vue from 'vue'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import Browser from '@/utils/browser'
import { axios } from '@/utils/request'

const frameId = 'printJS'

export function printToPdf (templateName, params, callback) {
  if (Browser.isFirefox() || Browser.isEdge() || Browser.isIE()) {
    showToPdf(templateName, params, callback)
  } else {
    getData(templateName, params).then(res => {
      print(res.data)
      callback && callback()
    }).catch(err => {
      console.log('getData catch ', err)
      callback && callback()
    })
  }
}

export function showToPdf (templateName, params, callback) {
  const token = Vue.ls.get(ACCESS_TOKEN)
  params[token.tokenName] = token.tokenValue
  const url = queryParams(process.env.VUE_APP_BASE_API + '/ureport/pdf/show?_u=file:' + templateName, params)
  let win = window.open(url, '_blank')
  win.focus()
  callback && callback()
}

function print (arrayBuffer) {
   // To prevent duplication and issues, remove any used printFrame from the DOM
  let usedFrame = document.getElementById(frameId)
  if (usedFrame) usedFrame.parentNode.removeChild(usedFrame)
  // Create iframe element
  let printFrame = document.createElement('iframe')
  // Hide iframe
  printFrame.setAttribute('style', 'visibility: hidden; height: 0; width: 0; position: absolute;')
  // Set iframe element id
  printFrame.setAttribute('id', frameId)
  // Pass response or base64 data to a blob and create a local object url
  let localPdf = new window.Blob([arrayBuffer], { type: 'application/pdf' })
  localPdf = window.URL.createObjectURL(localPdf)
  // Set iframe src with pdf document url
  printFrame.setAttribute('src', localPdf)
  // Append iframe element to document body
  document.getElementsByTagName('body')[0].appendChild(printFrame)
  // Get iframe element
  const iframeElement = document.getElementById(frameId)
  // Wait for iframe to load all content
  iframeElement.onload = () => {
    iframeElement.focus()
    iframeElement.contentWindow.print()
    window.URL.revokeObjectURL(localPdf)
  }
}

function getData (templateName, params) {
  return axios({
    method: 'get',
    url: '/ureport/pdf/show?_u=file:' + templateName,
    params: params,
    responseType: 'arraybuffer'
  })
}

function queryParams (url, params) {
  if (params) {
      url += '&' + Object.keys(params).map((key) => {
      return encodeURIComponent(key) + '=' + encodeURIComponent(params[key])
    }).join('&')
    return url
  }
  return url
}