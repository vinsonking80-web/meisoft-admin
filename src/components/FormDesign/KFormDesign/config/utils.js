'use strict'

/**
 * User: Jing.Zou
 * Date: 2020/9/19
 * Time: 14:46
 * Desc:
 */

import { allBasicsTypes, dynamicType } from './formItemsConfig'

/**
 * 通过路径获取文件名字
 * @param path
 * @returns {string}
 */
export function getFileNameByPath (path) {
  if (typeof path == 'string') {
    return path.slice(path.lastIndexOf('/') + 1)
  }
}

/**
 * 分析json信息
 * @param jsonData
 * @returns {{basicsItems: [], funDynamicKeys: [], basicsTypes: [], dataDynamicKeys: [], enumDynamicKeys: [], dictDynamicKeys: []}}
 */
export function analysisJsonInfo (jsonData) {
  let basicsItems = [],
    basicsTypes = [],
    enumDynamicKeys = [],
    dictDynamicKeys = [],
    funDynamicKeys = [],
    dataDynamicKeys = [];
  (function generatorData (_jsonDataList) {
    if (!Array.isArray(_jsonDataList)) {
      return
    }
    for (let i = 0; i < _jsonDataList.length; i++) {
      const record = _jsonDataList[i]
      switch (record.type) {
        case 'grid':
          let cols = record.columns
          for (let j = 0; j < cols.length; j++) {
            generatorData(cols[j].list)
          }
          break
        case 'card':
          generatorData(record.list)
          break
        case 'table':
          let trs = record.trs
          for (let j = 0; j < trs.length; j++) {
            const tds = trs[j].tds
            for (let k = 0; k < tds.length; k++) {
              generatorData(tds[k].list)
            }
          }
          break
        case 'batch':
          generatorData(record.list)
          break
      }

      // 获取动态数据相关
      if (record && record.options && record.options.dynamic && record.options.dynamicKey) {
        switch (record.options.dynamicType) {
          case dynamicType.enum[0]:
            enumDynamicKeys.push(record.options.dynamicKey)
            break
          case dynamicType.dict[0]:
            dictDynamicKeys.push(record.options.dynamicKey)
            break
          default:
            dataDynamicKeys.push(record.options.dynamicKey)
            break
        }
      } else if (record && record.options && record.options.handle === 'dynamic' && record.options.dynamicFun) {
        funDynamicKeys.push(record.options.dynamicFun)
      }

      // 基础表单控件筛选
      if (allBasicsTypes.includes(record.type)) {
        basicsItems.push(record)
        basicsTypes.includes(record.type) || basicsTypes.push(record.type)
      }
    }
  })(jsonData.list)
  return { basicsItems, basicsTypes, enumDynamicKeys, dictDynamicKeys, dataDynamicKeys, funDynamicKeys }
}