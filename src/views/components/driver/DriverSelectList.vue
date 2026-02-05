<template>
  <a-card :bordered="false">
    <a-modal
      title="司机选择"
      style="top: 50px;"
      :width="800"
      v-model="visible"
      @ok="handleOk">

      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="车牌号码">
                <a-input v-model="queryParam.carNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="司机姓名">
                <a-input v-model="queryParam.name" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="driverId"
        bordered
        :columns="columns"
        :data="loadData"
        :alert="options.alert"
        :rowSelection="options.rowSelection"
        class="pro-table ellipsis nowrap fixed"
      >

      </s-table>

    </a-modal>
  </a-card>
</template>

<script>
import { STable } from '@/components'
import { listDriverPage } from '@/api/basic/driver'

export default {
  name: 'DriverSelectList',
  props: {
    type: {
      type: [String],
      default: 'radio'
    },
    parentSelectedRows: {
      type: Array,
      default: () => []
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
      queryParam: {},
      // 表头
      columns: [
        {
          title: '车牌',
          dataIndex: 'carNo'
        },
        {
          title: '姓名',
          dataIndex: 'driverName'
        },
        {
          title: '手机',
          dataIndex: 'mobile'
        },
        {
          title: '身份证号',
          dataIndex: 'identityCard'
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          sorter: true
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return listDriverPage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listDriverPage catch ', err)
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
