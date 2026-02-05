import Vue from 'vue'
import axios from 'axios'
import { VueAxios } from './axios'
import notification from 'ant-design-vue/es/notification'
import { ACCESS_TOKEN } from '@/store/mutation-types'

// 创建 axios 实例
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // api base_url
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 100000 // 请求超时时间
})

const err = (error) => {
  if (error.response) {
    const config = error.response.config
    if (error.response.status === 404) {
      notification.error({ message: '404 Not Found', description: config.url })
    }
  }
  return Promise.reject(error)
}

// request interceptor
service.interceptors.request.use(config => {
  const token = Vue.ls.get(ACCESS_TOKEN)
  if (token) {
    config.headers[token.tokenName] = token.tokenValue // 让每个请求携带自定义 token 请根据实际情况自行修改
  }
  config.headers['Response-Wrapper'] = true
  return config
}, err)

// response interceptor
service.interceptors.response.use((response) => {
  // 校验Http状态码
  const res = response.data

  if (res instanceof ArrayBuffer) {
    return response
  }

  if (res.code === 0) {
    return response.data
  } else if (res.code === -2) {
    notification.error({ message: '请求未授权', description: res.msg })
  } else if (res.code === -3) {
    notification.error({ message: '资源未授权', description: res.msg })
  } else if (res.code === -6) {
    notification.warn({ message: '验证警告', description: res.msg })
  } else if (res.code === -7) {
    notification.warn({ message: '登录警告', description: res.msg })
    return response.data
  } else if (res.code === -8) {
    notification.warn({ message: '错误提醒', description: res.msg })
  } else {
    notification.error({ message: '请求出现错误', description: res.msg })
  }

  return Promise.reject(res.msg)
}, err)

const installer = {
  vm: {},
  install (Vue) {
    Vue.use(VueAxios, service)
  }
}

export {
  installer as VueAxios,
  service as axios
}
