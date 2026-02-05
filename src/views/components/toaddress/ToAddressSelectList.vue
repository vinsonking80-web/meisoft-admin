<template>
  <a-card :bordered="false">
    <a-modal
      title="发货人选择"
      style="top: 50px;"
      :width="800"
      v-model="visible"
      @ok="handleOk">

      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="企业姓名">
                <a-input v-model="queryParam.corpName" placeholder=""/>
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
        rowKey="addressId"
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
import { listClientDeliverAddressPage } from '@/api/basic/clientdeliveraddress'

export default {
  name: 'FromAddressSelectList',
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
          title: '企业名称',
          width: 200,
          fixed: 'left',
          dataIndex: 'corpName'
        },
        {
          title: '发货姓名',
          width: 100,
          dataIndex: 'deliverName'
        },
        {
          title: '发货人电话',
          width: 150,
          dataIndex: 'mobile'
        },
        {
          title: '装货市',
          width: 150,
          dataIndex: 'cityName'
        },
        {
          title: '装货区',
          width: 150,
          dataIndex: 'areaName'
        },
        {
          title: '装货详细地址',
          width: 300,
          dataIndex: 'address'
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return listClientDeliverAddressPage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listClientDeliverAddressPage catch ', err)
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
