import SockJS from 'sockjs-client'
import Stomp from 'stompjs'
import { _uuid } from '@/utils/util'

const user = {
  state: {
    stompClient: null
  },
  mutations: {
    ADD_STOP_CLIENT: (state, stompClient) => {
      state.stompClient = stompClient;
    },
    REMOVE_STOP_CLIENT: state => {
      if (state.stompClient != null) {
        state.stompClient.disconnect()
      }
      state.stompClient = null
    }
  },
  actions: {
    // 建立Socket连接
    SocketConnect ({ commit, state }, userId) {
      if (userId) {
        return new Promise(resolve => {
          const socket = new SockJS(process.env.VUE_APP_WS_API + '/message/ws'),
            stompClient = Stomp.over(socket);
          stompClient.connect({ userId }, function () {
            // 使用STOMP子协议的WebSocket客户端
            commit('ADD_STOP_CLIENT', stompClient);
            resolve(state.stompClient)
          })
          if (process.env.NODE_ENV === 'development') {
            socket.onclose = function() {
              console.log('socketClose', arguments)
            }
          }else {
            // stompClient.debug = null
          }
        })
      }
    },
    // 断开Socket连接
    SocketDisConnect ({ commit }, userId) {
      commit('REMOVE_STOP_CLIENT')
    },
    // 获取stomp实例对象
    GetStompClient({commit, state, getters, dispatch}, params) {
      if (state.stompClient) {
        return Promise.resolve(state.stompClient);
      }else {
        return dispatch('SocketConnect', getters.userInfo.userId)
      }
    }
  },
  getters: {
    stompClient: state => state.stompClient
  }
}

export default user
