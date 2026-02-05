'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/2/10
 * Time: 20:12
 * Desc:
 */

import store from '@/store'

// 字典指令
let dictionaryMethod = function(ele, bind) {
  let {arg, value, oldValue} = bind;
  if (value !== oldValue && arg) {
    store.dispatch('GetAllDictionary', arg).then(dictionaryMap => {
      if (dictionaryMap[arg]) {
        let res = dictionaryMap[arg].filter(({name, value: dictionaryValue}) => dictionaryValue === value);
        if (Array.isArray(res) && res.length) {
          ele.innerHTML = res[0].name;
        }
      }
    })
  }
}

export let dictionary = {
  inserted: dictionaryMethod,
  componentUpdated: dictionaryMethod
}

export default {
  install(Vue, options = {}) {
    Vue.directive('dictionary', dictionary);
  }
}