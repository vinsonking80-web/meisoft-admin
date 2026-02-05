<template>
  <a-card :bordered="false">
    <a-modal
      title="发货订单选择"
      style="top: 50px;"
      :width="800"
      v-model="visible"
      @ok="handleOk">

      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="订单编号">
                <a-input v-model="queryParam.goodsSourceCode" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'right', overflow: 'hidden' } || {} ">
                <a-button type="primary" htmlType="submit" @click="$refs.table.refresh(true)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="goodsOrderId"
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
import { listShipGoodsOrderPage } from '@/api/order/order'

export default {
  name: 'GoodsSelectList',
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
          title: '运单编号',
          width: 180,
          dataIndex: 'waybillNo'
        },
        {
          title: '客户名称',
          width: 200,
          dataIndex: 'custName'
        },
        {
          title: '货物名称',
          width: 100,
          dataIndex: 'goodsName'
        },
        {
          title: '要求装车时间',
          width: 150,
          dataIndex: 'loadDate'
        },
        {
          title: '货物包装',
          width: 100,
          dataIndex: 'packageName'
        },
        {
          title: '装货方式',
          width: 150,
          dataIndex: 'loadStyleName'
        },
        {
          title: '结算方式',
          width: 100,
          dataIndex: 'payStyleName'
        },
        {
          title: '重量',
          width: 100,
          dataIndex: 'weight'
        },
        {
          title: '体积',
          width: 100,
          dataIndex: 'volume'
        },
        {
          title: '数量',
          width: 100,
          dataIndex: 'qty'
        },
        {
          title: '代收货款',
          width: 100,
          dataIndex: 'helpAmt'
        },
        {
          title: '起发省',
          width: 100,
          dataIndex: 'fromProvinceName'
        },
        {
          title: '起发市',
          width: 100,
          dataIndex: 'fromCityName'
        },
        {
          title: '起发区',
          width: 100,
          dataIndex: 'fromAreaName'
        },
        {
          title: '提货地址',
          width: 300,
          dataIndex: 'fromAddress'
        },
        {
          title: '目的省',
          width: 100,
          dataIndex: 'toProvinceName'
        },
        {
          title: '目的市',
          width: 100,
          dataIndex: 'toCityName'
        },
        {
          title: '目的区',
          width: 100,
          dataIndex: 'toAreaName'
        },
        {
          title: '卸货地址',
          width: 300,
          dataIndex: 'toAddress'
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
        return listShipGoodsOrderPage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listShipGoodsOrderPage catch ', err)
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
