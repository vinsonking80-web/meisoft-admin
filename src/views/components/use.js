'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/12/7
 * Time: 11:12
 * Desc:
 */

import { ProRow, ProCol } from '@/views/components/layout'
import ProUpload from '@/views/components/upload/Upload'

export default {
  install (Vue) {
    Vue.component(ProRow.name, ProRow)
    Vue.component(ProCol.name, ProCol)
    Vue.component('ProUpload', ProUpload)
  }
}