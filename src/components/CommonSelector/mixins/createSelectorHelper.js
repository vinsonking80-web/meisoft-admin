'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/9/27
 * Time: 17:39
 * Desc: 用于创建选择器，提供双向数据交互实现
 */

import { hasProp } from '@/utils/util'

export default {
  model: {
    prop: 'value',
    event: 'change'
  },
  props: {
    value: [String, Object, Array],
    selected: [String, Object, Array],
    inputVisible: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      stageValue: [],
      stageSelected: [],
      stageInputVisible: false
    }
  },
  computed: {
    localValue: {
      get () {
        return hasProp(this, 'value') ? this.value : this.stageValue
      },
      set (newVal) {
        if (hasProp(this, 'value')) {
          this.$emit('change', newVal)
        } else {
          this.stageValue = newVal
        }
      }
    },
    localSelected: {
      get () {
        return hasProp(this, 'selected') ? this.selected : this.stageSelected
      },
      set (newVal) {
        if (hasProp(this, 'selected')) {
          this.$emit('update:selected', newVal)
        } else {
          this.stageSelected = newVal
        }
      }
    },
    localInputVisible: {
      get () {
        return hasProp(this, 'inputVisible') ? this.inputVisible : this.stageInputVisible
      },
      set (newVal) {
        if (hasProp(this, 'inputVisible')) {
          this.$emit('update:inputVisible', newVal)
        } else {
          this.stageInputVisible = newVal
        }
      }
    }
  }
}