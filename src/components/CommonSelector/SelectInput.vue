<template>
  <a-modal
    v-model="localValue"
    :title="inputTitle"
    :width="inputWidth"
    :ok-button-props="{
      loading: confirmLoading
    }"
    @ok="handleOk"
    v-bind="modalProps"
  >
    <a-form
      class="search"
      layout="inline"
    >
      <slot
        name="searchItem"
        :queryParam="queryParam"
      />
      <div class="operator pro-button-group">
        <a-button
          type="primary"
          html-type="submit"
          @click="onSearch"
        >
          查询
        </a-button>
        <a-button @click="clearQueryParam">
          重置
        </a-button>
      </div>
    </a-form>

    <a-row
      :gutter="32"
      type="flex"
    >
      <a-col :span="inputShowSelected ? 19 : 24">
        <s-table
          ref="table"
          class="pro-table ellipsis nowrap"
          size="small"
          :row-key="rowKey"
          :columns="columns"
          :data="loadData"
          :row-selection="rowSelection"
          :scroll="{x: true, y: 280}"
          @dblclickRow="handleDblclickRow"
        >
          <template
            v-for="(index, name) in $slots"
            :slot="name"
          >
            <slot :name="name" />
          </template>
          <template
            v-for="(index, name) in $scopedSlots"
            v-slot:[name]="text, record"
          >
            <slot
              :name="name"
              v-bind="{text, record}"
            />
          </template>
        </s-table>
      </a-col>
      <a-col
        :span="inputShowSelected ? 5 : 0"
        class="selected"
      >
        <div class="selected-header">
          <span>已选&nbsp;<a-badge :count="selected.length" /></span>
          <a-button
            size="small"
            type="link"
            @click="clearSelected"
          >
            清空
          </a-button>
        </div>
        <div class="selected-body">
          <transition-group name="slide-fade">
            <div
              v-for="row in selected"
              :key="row[rowKey]"
            >
              <slot
                name="selectedRow"
                :data="row"
                :remove="remove"
              >
                <div
                  :title="row[rowLabelKey]"
                  class="selected-item"
                >
                  <span class="selected-item-text">
                    <slot
                      name="selectedTitle"
                      :data="row"
                      :remove="remove"
                    >
                      {{ row[rowLabelKey] }}
                    </slot>
                  </span>
                  <a-icon
                    class="selected-item-icon"
                    type="close"
                    @click="remove(row)"
                  />
                </div>
              </slot>
            </div>
          </transition-group>
        </div>
      </a-col>
    </a-row>
  </a-modal>
</template>

<script>

import { STable } from '@/components'
import vModel from '@/mixins/vModel'

export default {
  name: 'SelectInput',
  components: {
    STable
  },
  mixins: [vModel],
  inject: ['instStore'],
  data () {
    return {
      // 查询参数
      queryParam: {},
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {

        if (typeof this.dataApi !== 'function') {
          return Promise.reject('未设置dataApi')
        }

        let params = Object.assign({}, parameter, this.queryParam, this.dynamicRequestParams)

        return this.dataApi(this.beforeGetterData ? this.beforeGetterData(params) : params)
          .then(res => {
            return this.afterGetterData ? this.afterGetterData(res.data) : res.data
          }).catch(err => {
            console.error('dataApi catch ', err)
          })
      },
      selectedKeys: [],
      selected: [],
      confirmLoading: false
    }
  },
  computed: {
    // 选择类型
    type () {
      return this.multiple ? 'checkbox' : 'radio'
    },
    // 行选择
    rowSelection () {
      return this.allowRowSelection ? {
        type: this.type,
        selectedRowKeys: this.selectedKeys,
        selectedRows: this.selected,
        onChange: this.handleSelectChange
      } : null
    },
    modalProps () {
      return {
        ...this.allowRowSelection ? {} : { footer: null }
      }
    },

    /**
     * 来自instStore
     */
    changeSelected () {
      return this.instStore.changeSelected
    },
    rootSelected () {
      return this.instStore.selected
    },
    rootSelectedKeys () {
      return this.instStore.selectedKeys
    },
    autoClear () {
      return this.instStore.autoClear
    },
    multiple () {
      return this.instStore.multiple
    },
    rowKey () {
      return this.instStore.rowKey
    },
    rowLabelKey () {
      return this.instStore.rowLabelKey
    },
    selectedPosition () {
      return this.instStore.selectedPosition
    },
    columns () {
      return this.instStore.inputColumns
    },
    dataApi () {
      return this.instStore.dataApi
    },
    inputTitle () {
      return this.instStore.inputTitle
    },
    inputWidth () {
      return this.instStore.inputWidth
    },
    disabled () {
      return this.instStore.disabled
    },
    allowRowSelection () {
      return this.instStore.allowRowSelection
    },
    inputShowSelected () {
      return this.instStore.inputShowSelected
    },
    beforeGetterData () {
      return this.instStore.beforeGetterData
    },
    afterGetterData () {
      return this.instStore.afterGetterData
    },
    dynamicRequestParams () {
      return this.instStore.dynamicRequestParams
    }
  },
  watch: {
    value (value) {
      if (value) {
        this.updateSelect(
          this.autoClear ? [] : this.rootSelectedKeys,
          this.autoClear ? [] : this.rootSelected
        )
        if (this.autoClear) {
          this.$nextTick(() => {
            this.onSearch()
          })
        }
      }
    },
    dynamicRequestParams: {
      handler () {
        this.onSearch()
      },
      deep: true
    }
  },
  methods: {
    async handleOk () {
      this.confirmLoading = true
      try {
        await this.changeSelected(this.selectedKeys, this.selected)
      } finally {
        this.confirmLoading = false
      }
    },
    handleSelectChange (selectedKeys, selected) {
      this.selectedKeys = selectedKeys
      this.selected = selected
    },
    onSearch () {
      this.$refs.table && this.$refs.table.refresh(true)
    },
    clearQueryParam () {
      this.queryParam = {}
      this.$refs.table.refresh(true)
    },
    handleDblclickRow (selectType) {
      selectType === 'radio' && this.handleOk()
    },
    remove (row) {
      let selectedKeys = this.selectedKeys.filter(curRowKey => row[this.rowKey] !== curRowKey),
        selected = this.selected.filter(curRow => row[this.rowKey] !== curRow[this.rowKey])
      this.updateSelect(selectedKeys, selected)
    },
    removeAll () {
      this.selectedKeys = []
      this.selected = []
    },
    updateSelect (selectedKeys, selected) {
      this.selectedKeys = selectedKeys
      this.selected = selected
      this.refreshSelectStatus()
    },
    /**
     * 刷新选择状态
     */
    refreshSelectStatus () {
      this.$nextTick(() => {
        this.$refs.table && this.$refs.table.updateSelect(this.selectedKeys, this.selected)
      })
    },
    clearSelected () {
      this.selectedKeys = []
      this.selected = []
    }
  }
}
</script>
<style lang="less" scoped>

.flex-hor(@hor: start; @ver: center) {
  min-width: 0;
  display: flex;
  align-items: @ver;
  justify-content: @hor;
}

.search {
  margin-bottom: 16px;
}

.operator {
  padding: 4px 0;
  float: right;
}

.selected {
  border-left: 1px solid #efefef;

  &-header {
    padding-left: 16px;
    height: 40px;
    line-height: 40px;
    background: #f5f5f5;
    border-radius: 4px;
    .flex-hor(space-between, center)
  }

  &-body {
    padding: 16px 0 16px 16px;
    height: 280px;
    overflow-y: auto;
    overflow-x: hidden;
  }

  &-item {
    color: rgba(0, 0, 0, .65);
    font-size: 12px;
    border: 1px solid #d9d9d9;
    background: #fafafa;
    border-radius: 4px;
    white-space: nowrap;
    height: 36px;
    padding: 0 8px 0 12px;
    margin-bottom: 8px;
    .flex-hor(space-between, center);

    &-text {
      text-overflow: ellipsis;
      overflow: hidden;
    }

    &-close {
      margin-left: 4px;
    }
  }
}

.slide-fade-enter-active {
  transition: all .2s ease;
}

.slide-fade-leave-active {
  transition: all .2s ease;
}

.slide-fade-enter, .slide-fade-leave-to {
  transform: translateX(10px);
  opacity: 0;
}
</style>