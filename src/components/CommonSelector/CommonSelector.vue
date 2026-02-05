<template>
  <div v-show="!hidden">
    <slot name="selectView">
      <select-view>
        <template
          v-for="(index, name) in $slots"
          :slot="name"
        >
          <slot :name="name" />
        </template>
        <template
          v-for="(index, name) in $scopedSlots"
          v-slot:[name]="slotProps"
        >
          <slot
            :name="name"
            v-bind="{slotProps}"
          />
        </template>
      </select-view>
    </slot>
    <slot name="selectInput">
      <select-input v-model="inputVisible">
        <template
          v-for="(index, name) in $slots"
          :slot="name"
        >
          <slot :name="name" />
        </template>
        <template
          v-for="(index, name) in $scopedSlots"
          v-slot:[name]="slotProps"
        >
          <slot
            :name="name"
            v-bind="{slotProps}"
          />
        </template>
      </select-input>
    </slot>
  </div>
</template>

<script>

import commonSelectorHelper from './mixins/commonSelectorHelper'
// 视图组件：主要用于显示已选的数据
import SelectView from './SelectView'
// 输入组件：主要用于数据选择
import SelectInput from './SelectInput'

export default {
  name: 'CommonSelector',
  components: {
    SelectView,
    SelectInput
  },
  mixins: [commonSelectorHelper],
  provide () {
    return {
      instStore: this
    }
  },
  props: {
    /**
     * 公共属性
     */
    // 唯一key
    rowKey: {
      type: String,
      required: true
    },
    // 标签key
    rowLabelKey: {
      type: String,
      required: true
    },
    // 隐藏
    hidden: {
      type: Boolean,
      default: false
    },
    // 允许空选
    allowChooseEmpty: {
      type: Boolean,
      default: true
    },
    // 自动清空：每次显示输入组件自动清空
    autoClear: {
      type: Boolean,
      default: false
    },

    /**
     * 输入视图独有属性
     */
    // 已选择的位置，暂时只放在右侧与下侧
    selectedPosition: {
      type: String,
      default: 'right',
      validator (val) {
        return ['bottom', 'right'].includes(val)
      }
    },
    // 表列
    inputColumns: {
      type: Array,
      default: () => ([])
    },
    // 输入视图显示选择
    inputShowSelected: {
      type: Boolean,
      default: true
    },
    // 输入视图标题
    inputTitle: {
      type: String,
      default: null
    },
    // 输入视图宽度
    inputWidth: {
      type: Number,
      default: 1000
    },
    // 查询接口
    dataApi: {
      type: Function,
      default: null
    },
    // 获取数据前
    beforeGetterData: {
      type: Function,
      default: null
    },
    // 获取数据后：支持返回Promise
    afterGetterData: {
      type: Function,
      default: null
    },
    allowRowSelection: {
      type: Boolean,
      default: true
    },
    // 动态的请求参数
    dynamicRequestParams: Object,

    /**
     * 选择器相关
     */
    disabled: {
      type: Boolean,
      default: false
    },
    readOnly: {
      type: Boolean,
      default: true
    },
    placeholder: {
      type: String,
      default: '请选择'
    }
  },
  methods: {
    /**
     * 显示输入视图
     */
    showInput () {
      this.inputVisible = true
    },
    async changeSelected (selectedKeys, selected) {
      if (selected.length !== 0) {
        this.selectedKeys = selectedKeys
        this.selected = selected
      } else if (this.allowChooseEmpty) {
        this.selectedKeys = []
        this.selected = []
      }
      this.inputVisible = false
      this.$nextTick(() => {
        this.$emit('confirm', this.selectedKeys, this.selected)
      })
    }
  }
}
</script>