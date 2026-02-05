'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/3/11
 * Time: 13:33
 * Desc:
 */

export const phone = new RegExp(/^1[3456789]\d{9}$/);

export const checkPhone = val => {
  return phone.test(val)
}