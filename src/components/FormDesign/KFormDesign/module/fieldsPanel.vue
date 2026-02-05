<template>
  <a-modal
    v-model="fieldsPanelVisible"
    :width="1000"
    title="选择字段初始化表单"
    @ok="handleFieldsSelect"
  >
    <div class="field">
      <div class="field-header">
        <a-checkbox
          :checked="checkedAll"
          :indeterminate="indeterminate"
          @change="handleChangeAll"
          style="margin-left: 10px"
        >
          全选
        </a-checkbox>
        <a-input-search
          v-model="keywords"
          style="width: 200px"
          placeholder="输入字段名进行搜索"
        />
      </div>
      <a-divider style="margin: 20px 0 10px 0" />
      <a-checkbox-group
        v-model="selectedFields"
        @change="handleChange"
        class="field-list"
      >
        <div
          class="field-list_item"
          v-for="(field, index) in fields"
          v-show="field.fieldName.indexOf(keywords) > -1"
        >
          <a-checkbox
            :key="field.field"
            :value="field.field"
            style="width: 100%"
          >
            {{ field.fieldName }}
          </a-checkbox>
          <div class="field-list_item-extra">
            <a-select
              v-model="field.formType"
              :disabled="!selectedFields.includes(field.field)"
              optionFilterProp="children"
              style="width: 100%"
              size="small"
              showSearch
            >
              <a-select-option
                v-for="cp in basicsList"
                :key="cp.type"
              >
                {{ cp.label }}
              </a-select-option>
            </a-select>
          </div>
        </div>
      </a-checkbox-group>
    </div>
  </a-modal>
</template>

<script>

import { debounce } from 'lodash'
import { basicsList } from '../config/formItemsConfig'
import { listApiFields } from '@api/iam/apiField'

const basicsMapper = new Map(basicsList.map(bsc => [bsc.type, bsc]))

export default {
  name: 'fieldsPanel',
  props: {
    basicPath: {
      type: String,
      default: process.env.VUE_APP_BASE_API
    },
    accessAddress: {
      type: String,
      required: true
    },
    value: {
      type: [String, Number, Boolean, Date, Array],
      default: ''
    }
  },
  data () {
    return {
      checkedAll: false, // 全选状态
      indeterminate: false, // 半选状态
      keywords: '', // 关键字搜索
      fields: [], // 字段列表
      allFieldsKey: [], // 字段所有键名
      selectedFields: [] // 已经选择的字段
    }
  },
  computed: {
    fieldsPanelVisible: {
      get () {
        return this.value
      },
      set (value) {
        this.$emit('input', value)
      }
    },
    basicsList () {
      // 基础控件列表
      return basicsList
    },
    basicsMapper () {
      return basicsMapper
    }
  },
  mounted () {
    this.getFieldsByService()
  },
  methods: {
    // 获取服务字段
    getFieldsByService: debounce(async function() {
      let { data: fields } = await listApiFields({
        basicPath: this.basicPath,
        serviceName: this.serviceName,
        accessAddress: this.accessAddress
      })
      let allFieldsKey = []
      this.fields = fields.map(field => {
        allFieldsKey.push(field.field)
        return { ...field, formType: 'input' }
      })
      this.allFieldsKey = allFieldsKey
    }, 50),
    // 获取生成的表单配置
    getFormListConfig () {
      let listConfig = []
      for (let i = 0; i < this.fields.length; i++) {
        const field = this.fields[i]
        if (this.selectedFields.includes(field.field)) {
          let basicConfig = this.getBasicConfig(field.formType)
          basicConfig.key = field.field + '_' + new Date().getTime()
          basicConfig.model = field.field
          basicConfig.label = field.fieldName
          basicConfig.label = field.fieldName
          basicConfig && listConfig.push(basicConfig)
        }
      }
      return listConfig
    },
    /**
     * 获取基础控件配置
     * @param formType
     * @returns {unknown}
     */
    getBasicConfig (formType) {
      let basicConfig = this.basicsMapper.get(formType)
      if (basicConfig) {
        basicConfig = JSON.parse(JSON.stringify(basicConfig))
        delete basicConfig.icon
        delete basicConfig.model
      }
      return basicConfig
    },
    /**
     * 处理单选
     */
    handleChange (checkedList) {
      this.indeterminate = !!checkedList.length && checkedList.length < this.allFieldsKey.length
      this.checkedAll = checkedList.length === this.allFieldsKey.length
    },
    /**
     * 处理全选
     */
    handleChangeAll (e) {
      Object.assign(this, {
        selectedFields: e.target.checked ? this.allFieldsKey : [],
        indeterminate: false,
        checkedAll: e.target.checked
      })
    },
    handleFieldsSelect () {
      let formListConfig = this.getFormListConfig()
      // 有card包裹表单
      this.$emit('confirm', [
        {
          type: 'card',
          label: '',
          list: formListConfig,
          key: new Date().getTime()
        }
      ])
      this.fieldsPanelVisible = false
    }
  },
  watch: {
    basicPath () {
      this.getFieldsByService().then(e => {
        this.selectedFields = []
      })
    },
    accessAddress () {
      this.getFieldsByService().then(e => {
        this.selectedFields = []
      })
    },
    fieldsPanelVisible (visible) {
      if (visible) {
        this.selectedFields = []
        this.indeterminate = false
        this.checkedAll = false
      }
    }
  }
}
</script>

<style lang="less" scoped>

.field {

  &-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &-list {
    display: flex;
    flex-wrap: wrap;
    height: 320px;
    padding: 10px;
    margin: -10px;
    overflow-y: auto;

    &_item {
      padding: 10px;
      border-radius: 6px;
      flex: 0 0 20%;
      transition: all .3s;

      &:hover {
        box-shadow: 1px 1px 10px #cccccc;
      }

      &-extra {
        margin-left: 25px;
        margin-top: 10px;
      }
    }
  }
}

</style>