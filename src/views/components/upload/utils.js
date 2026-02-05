'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/10/28
 * Time: 19:37
 * Desc:
 */

export const createValidatorFileList = function(requiredMessages = '请上传') {
  return function(rule, value, callback) {
    if (!value || (Array.isArray(value) && !value.length)) {
      rule.required ? callback(requiredMessages) : callback()
    } else if (value.every(({ status }) => status === 'done')) {
      callback()
    } else {
      callback('文件上传未完毕，请稍后')
    }
  }
}