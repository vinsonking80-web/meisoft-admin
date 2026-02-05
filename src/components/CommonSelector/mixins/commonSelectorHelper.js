'use strict'

/**
 * User: Jing.Zou
 * Date: 2020/9/28
 * Time: 08:54
 * Desc:
 */

import { hasProp } from '@/utils/util'

// 转化getter数据，非数组转化为数组
const coverGetterData = function(target) {
  return target ? !Array.isArray(target) ? [target] : target : []
}

// 转化setter数据，根据当前是多选单选返回
const coverSetterData = function(target, multiple) {
  return multiple ? target : target[0]
}

export default {
  model: {
    prop: 'parentSelectedKeys',
    event: 'change'
  },
  props: {
    multiple: {
      type: Boolean,
      default: true
    },
    parentSelectedKeys: [String, Object, Array],
    parentSelected: [String, Object, Array],
    parentInputVisible: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      stageParentSelectedKeys: [],
      stageParentSelected: [],
      stageParentInputVisible: false
    }
  },
  computed: {
    selectedKeys: {
      get () {
        return this.dynamicCoverGetterData(
          'parentSelectedKeys',
          this.parentSelectedKeys,
          this.stageParentSelectedKeys
        )
      },
      set (newVal) {
        this.dynamicCoverSetterData(
          'parentSelectedKeys',
          newVal,
          this.stageParentSelectedKeys
        )
      }
    },
    selected: {
      get () {
        return this.dynamicCoverGetterData(
          'parentSelected',
          this.parentSelected,
          this.stageParentSelected
        ).filter(i => {
          if (this.rowKey) {
            return this.selectedKeys.includes(i[this.rowKey])
          }
          return true
        })
      },
      set (newVal) {
        this.dynamicCoverSetterData(
          'parentSelected',
          newVal,
          this.stageParentSelected,
          true
        )
      }
    },
    inputVisible: {
      get () {
        return hasProp(this, 'parentInputVisible') ? this.parentInputVisible : this.stageParentInputVisible
      },
      set (newVal) {
        if (hasProp(this, 'parentInputVisible')) {
          this.$emit('update:parentInputVisible', newVal)
        } else {
          this.stageParentInputVisible = newVal
        }
      }
    }
  },
  methods: {
    // 动态转化getter数据
    dynamicCoverGetterData (prop, parentTarget, stageTarget) {
      if (hasProp(this, prop)) {
        return coverGetterData(parentTarget)
      } else {
        return coverGetterData(stageTarget)
      }
    },
    // 动态转化setter数据
    dynamicCoverSetterData (prop, setterValue, stageTarget, isSync) {
      if (hasProp(this, prop)) {
        this.$emit(isSync ? `update:${prop}` : 'change', coverSetterData(setterValue, this.multiple))
      } else {
        stageTarget = setterValue
      }
    }
  }
}