'use strict'

/**
 * User: Jing.Zou
 * Date: 2020/3/11
 * Time: 13:33
 * Desc:
 */

/**
 * 手机号码验证
 * @param rule
 * @param value
 * @param callback
 */
export function validatorPhone(rule, value, callback) {
  const regex = /^1[3456789]\d{9}$/
  if (value && !regex.test(value)) {
    callback(new Error('请输入正确的手机号码'))
  }
  callback()
}

/**
 * 身份证号码验证
 * @param rule
 * @param value
 * @param callback
 */
export function validatorIdCard(rule, value, callback) {
  const regex = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
  if (value && !regex.test(value)) {
    callback(new Error('请输入正确的身份证号码'))
  }
  callback()
}

/**
 * 密码强度验证
 * @param rule
 * @param value
 * @param callback
 */
export function validatorPassword(rule, value, callback) {
  const regex = /(?![A-Z]*$)(?![a-z]*$)(?![0-9]*$)(?![^a-zA-Z0-9]*$)/
  if (value && !regex.test(value)) {
    callback(new Error('密码必须由大写字母、小写字母、数字、特殊符号组成'))
  }
  callback()
}