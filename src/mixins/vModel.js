'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/9/25
 * Time: 13:07
 * Desc:
 */

import { hasProp } from '@/utils/util'

/**
 * vModel
 * @param modelProp 双向绑定的字段
 * @param localProp 当前组件绑定的字段
 */

export default {
  model: {
    prop: 'value',
    event: 'change'
  },
  data () {
    return {
      stageValue: null
    }
  },
  props: {
    value: [String, Number, Boolean, Date, Array]
  },
  computed: {
    localValue: {
      get () {
        return hasProp(this, 'value') ? this.value : this.stageValue
      },
      set (newVal) {
        if (hasProp(this, 'value')) {
          this.$emit('change', newVal)
        }else {
          this.stageValue = newVal
        }
      }
    }
  }
}