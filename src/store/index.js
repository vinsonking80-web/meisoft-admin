import Vue from 'vue'
import Vuex from 'vuex'

import app from './modules/app'
import user from './modules/user'
import permission from './modules/permission'
import websocket from './modules/websocket'
import dictionary from './modules/dictionary'
import enums from './modules/enums'
import consts from './modules/consts'
import getters from './getters'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    app,
    user,
    permission,
    websocket,
    dictionary,
    enums,
    consts
  },
  state: {

  },
  mutations: {

  },
  actions: {

  },
  getters
})
