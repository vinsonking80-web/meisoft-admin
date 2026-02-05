'use strict'

/**
 * User: Jing.Zou
 * Date: 2020/2/27
 * Time: 21:55
 * Desc: 常量定义
 */

const constDefine = {
  SUPER_USER_ID: '1085713213909594114',
  SUPER_TENANT_ID: '1112591551832508417'
}

const mapConstState = function() {
  let state = {};
  Object.keys(constDefine).map(key => {
    state[key] = constDefine[key];
  });
  return state;
}

const mapConstGetters = () => {
  let state = {};
  Object.keys(constDefine).map(key => {
    state[key] = state => state[key];
  });
  return state;
}

export default {
  state: mapConstState(),
  getters: mapConstGetters()
}