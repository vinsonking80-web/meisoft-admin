<template>
  <a-card :bordered="false">
    <a-modal
      title="服务选择"
      style="top: 50px;"
      :width="1024"
      v-model="visible"
      @ok="handleOk">

      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="名称">
                <a-input v-model="queryParam.name" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="服务名称">
                <a-input v-model="queryParam.serviceName" style="width: 100%"/>
              </a-form-item>
            </a-col>

            <template v-if="advanced">
              <a-col :md="8" :sm="24">
                <a-form-item label="访问地址">
                  <a-input v-model="queryParam.accessAddress" style="width: 100%"/>
                </a-form-item>
              </a-col>

              <a-col :md="8" :sm="24">
                <a-form-item label="记录日志">
                  <a-select v-model="queryParam.isInternal" placeholder="请选择" default-value="0">
                    <a-select-option value="0">否</a-select-option>
                    <a-select-option value="1">是</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
            </template>
            <a-col :md="!advanced && 8 || 24" :sm="24">
            <span class="table-page-search-submitButtons" :style="advanced && { float: 'right', overflow: 'hidden' } || {} ">
              <a-button type="primary" htmlType="submit" @click="$refs.table.refresh(true)">查询</a-button>
              <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
              <a @click="toggleAdvanced" style="margin-left: 8px">
                {{ advanced ? '收起' : '展开' }}
                <a-icon :type="advanced ? 'up' : 'down'"/>
              </a>
            </span>
            </a-col>
          </a-row>
        </a-form>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="serviceId"
        bordered
        :columns="columns"
        :data="loadData"
        :alert="options.alert"
        :rowSelection="options.rowSelection"
        class="pro-table ellipsis nowrap fixed"
        :scroll="{y: 265}"
      >
      <span slot="serial" slot-scope="text, record, index">
        {{ index + 1 }}
      </span>
      </s-table>

    </a-modal>
  </a-card>
</template>

<script>
import { STable } from '@/components'
import { listServicePage } from '@/api/iam/service'

export default {
  name: 'ServiceSelectList',
  props: {
    type: {
      type: [String],
      default: 'radio'
    }
  },
  components: {
    STable
  },
  data () {
    return {
      visible: false,
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {
        isWhite: '0'
      },
      // 表头
      columns: [
        {
          title: '名称',
          dataIndex: 'name',
          width: 140,
          tooltip: true
        },
        {
          title: '服务名称',
          dataIndex: 'serviceName',
          width: 140,
          tooltip: true
        },
        {
          title: '访问地址',
          dataIndex: 'accessAddress',
          width: 140,
          tooltip: true
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          width: 190,
          tooltip: true
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return listServicePage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listServicePage catch ', err)
          })
      },

      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: { show: true, clear: () => { this.selectedRowKeys = [] } },
        rowSelection: {
          type: this.type,
          selectedRowKeys: this.selectedRowKeys,
          onChange: this.onSelectChange
        }
      }
    }
  },
  created () {

  },
  methods: {
    handleOk () {
      if (this.selectedRowKeys.length !== 0) {
        this.close()
        this.$emit('change', this.selectedRows)
      }
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    open() {
      this.visible = true
    },
    close() {
      this.visible = false
    }
  }
}
</script>
