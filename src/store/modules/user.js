import Vue from 'vue'
import { login, getInfo, logout } from '@/api/login'
import { ACCESS_TOKEN } from '@/store/mutation-types'
import { welcome } from '@/utils/util'
import filters from '@/utils/filter'

const user = {
  state: {
    token: '',
    name: '',
    welcome: '',
    avatar: '',
    elements: [],
    info: {},
    pageQueryParam: new Map()
  },

  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_NAME: (state, { name, welcome }) => {
      state.name = name
      state.welcome = welcome
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
    },
    SET_ELEMENTS: (state, elements) => {
      state.elements = elements
    },
    SET_INFO: (state, info) => {
      state.info = info
    },
    SET_PAGE_QUERY_PARAM: (state, {path, queryParam}) => {
      state.pageQueryParam.set(path, queryParam)
    }
  },

  actions: {
    // 登录
    Login ({ commit }, userInfo) {
      return new Promise((resolve, reject) => {
        login(userInfo).then(response => {
          const result = response.data
          if (result && result.tokenTimeout && result.tokenTimeout > 0) {
            Vue.ls.set(ACCESS_TOKEN, result, result.tokenTimeout * 1000)
          } else {
            Vue.ls.set(ACCESS_TOKEN, result)
          }
          commit('SET_TOKEN', result)
          resolve(response)
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 获取用户信息
    GetInfo ({ commit }) {
      return new Promise((resolve, reject) => {
        getInfo().then(response => {
          const result = response.data

          commit('SET_ELEMENTS', result.elements)
          commit('SET_INFO', result)
          commit('SET_NAME', {name: result.accountName, welcome: welcome()})
          commit('SET_AVATAR', filters.defaultAvatar(result.user.avatar))

          resolve(response)
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 登出
    Logout ({ commit, state }) {
      return new Promise((resolve) => {
        logout().then(() => {
          commit('SET_TOKEN', {})
          commit('SET_INFO', {})
          commit('SET_NAME', {})
          commit('SET_AVATAR', '')
          commit('SET_ELEMENTS', [])
          Vue.ls.remove(ACCESS_TOKEN)
          resolve()
        }).catch(() => {
          resolve()
        })
      })
    },

    // 清空
    Clear ({ commit, state }) {
      return new Promise((resolve) => {
        commit('SET_TOKEN', {})
        commit('SET_INFO', {})
        commit('SET_NAME', {})
        commit('SET_AVATAR', '')
        commit('SET_ELEMENTS', [])
        Vue.ls.remove(ACCESS_TOKEN)
        resolve()
      })
    },

    //设置列表查询参数
    SetPageQueryParam: ({commit}, {path, queryParam}) => {
      commit('SET_PAGE_QUERY_PARAM', {path, queryParam})
    }

  }
}

export default user
