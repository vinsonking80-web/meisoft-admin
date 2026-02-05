'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/2/10
 * Time: 19:12
 * Desc:
 */

import { listMapDictionaryByCategorys } from '@/api/basic/dictionary'
import { isPlainObject } from 'lodash'

const getDictMapKey = (category, busiBodyId, busiUnitId) => {
  let keys = [];
  category && keys.push(category);
  category && keys.push(busiBodyId);
  category && keys.push(busiUnitId);
  return keys.join('_');
}

const handleBackDictMap = (dictionaryMap, categorys = [], busiBodyId, busiUnitId) => {
  let handleBackDictMap = {};
  categorys.map(category => {
    let dictMapKey = getDictMapKey(category, busiBodyId, busiUnitId);
    if (dictionaryMap[dictMapKey]) {
      handleBackDictMap[category] = dictionaryMap[dictMapKey];
    }
  });
  return handleBackDictMap;
}

const dictionary = {
  state: {
    dictionaryMap: {},
    dictionaryAllMap: {}
  },
  mutations: {
    SET_DATE_CODE: (state, {busiBodyId, busiUnitId, dictionarys}) => {
      if (dictionarys) {
        Object.keys(dictionarys).map(category => {
          state.dictionaryMap[getDictMapKey(category, busiBodyId, busiUnitId)] = (dictionarys[category] || []).map(item => {
            return {...item, label: item.name}
          });
        })
      }
    },
    SET_ALL_DATE_CODE: (state, {dictionarys}) => {
      if (dictionarys) {
        Object.keys(dictionarys).map(category => {
          state.dictionaryAllMap[category] = (dictionarys[category] || []).map(item => {
            return {...item, label: item.name}
          });
        })
      }
    }
  },
  actions: {
    GetDictionary({commit, state}, params) {
      return new Promise(((resolve, reject) => {
        let asyncCategorys = [],// 需要一步查询的码表类型
          categorys = [], busiBodyId, busiUnitId;;
        if (typeof params == 'string') {
          categorys = [params]
        }else if (Array.isArray(params)) {
          categorys = params;
        }else if (isPlainObject(params)) {
          categorys = params.categorys;
          busiBodyId = params.busiBodyId;
          busiUnitId = params.busiUnitId;
        }
        categorys.map(category => {
          // 如果不存在码表值，则需要异步查询
          if (!state.dictionaryMap[category]) {
            asyncCategorys = [...asyncCategorys, category];
          }
        })

        if (asyncCategorys.length) {
          listMapDictionaryByCategorys(categorys).then(res => {
            commit('SET_DATE_CODE', {busiBodyId, busiUnitId, dictionarys: res.data});
            resolve(handleBackDictMap(state.dictionaryMap, categorys, busiBodyId, busiUnitId))
          }).catch(error => {
            reject(error)
          })
        }else {
          resolve(handleBackDictMap(state.dictionaryMap, categorys, busiBodyId, busiUnitId))
        }
      }))

    },
    GetAllDictionary({commit, state}, params) {
      return new Promise(((resolve, reject) => {
        let asyncCategorys = [],// 需要一步查询的码表类型
          categorys = [];
        if (typeof params == 'string') {
          categorys = [params]
        }else if (Array.isArray(params)) {
          categorys = params;
        }else if (isPlainObject(params)) {
          categorys = params.categorys;
        }

        categorys.map(category => {
          // 如果不存在码表值，则需要异步查询
          if (!state.dictionaryAllMap[category]) {
            asyncCategorys = [...asyncCategorys, category];
          }
        })

        if (asyncCategorys.length) {
          listMapDictionaryByCategorys(categorys).then(res => {
            commit('SET_ALL_DATE_CODE', {dictionarys: res.data});
            resolve(state.dictionaryAllMap)
          }).catch(error => {
            reject(error)
          })
        }else {
          resolve(state.dictionaryAllMap)
        }
      }))
    }
  }
}

export default dictionary;