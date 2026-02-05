<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="企业名称">
                <a-input v-model="queryParam.corpName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="制单日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="refreshTable(queryParam.isAdd)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {isAdd : '0'}">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button type="primary" icon="select" @click="handleAdd()">制作开票申请单</a-button>
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
        <a-button type="primary" icon="search" @click="searchTax()">查询开票申请单</a-button>
      </div>

      <a-tabs :defaultActiveKey="defaultActiveKey" @change="tabCallback">
        <a-tab-pane tab="未选定明细" key="0">
          <s-table
            ref="unTable"
            size="small"
            rowKey="assignId"
            bordered
            :columns="columns"
            :data="loadData"
            :alert="options.alert"
            :rowSelection="options.rowSelection"
            class="pro-table ellipsis nowrap fixed"
          >
            <span slot="serial" slot-scope="text, record, index">
              {{ index + 1 }}
            </span>
            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="lookOrder(record)">详情</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-tab-pane tab="已选定明细" key="1">
          <s-table
            ref="table"
            size="small"
            rowKey="assignId"
            bordered
            :columns="columns"
            :data="loadData"
            :alert="options.alert"
            :rowSelection="options.rowSelection"
            class="pro-table ellipsis nowrap fixed"
          >
            <span slot="serial" slot-scope="text, record, index">
              {{ index + 1 }}
            </span>
            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="lookOrder(record)">详情</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-button slot="tabBarExtraContent" type="primary" icon="plus" v-if="defaultActiveKey === '0'" @click="addOrDelete('1')" :loading='basketloading'>加入篮子</a-button>
        <a-button slot="tabBarExtraContent" type="primary" icon="minus" v-if="defaultActiveKey === '1'" @click="addOrDelete('0')" :loading='basketloading'>踢出篮子</a-button>
      </a-tabs>
    </a-card>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
//import { listInvoiceShipAssginPage, addOrDeleteBasket } from '@/api/order/carassgin'

export default {
  name: 'TaxassignList',
  components: {
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      downloading: false,
      basketloading: false,
      // 查询参数
      queryParam: {isAdd : '0'},
      defaultActiveKey: '0',
      // 表头
      columns: [
        {
          title: '序号',
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '企业名称',
          width: 200,
          tooltip: true,
          fixed: 'left',
          dataIndex: 'corpName'
        },
        {
          title: '车牌号码',
          width: 100,
          fixed: 'left',
          dataIndex: 'carNo'
        },
        {
          title: '司机姓名',
          width: 100,
          fixed: 'left',
          dataIndex: 'driverName'
        },
        {
          title: '起发市',
          width: 100,
          dataIndex: 'fromCityName'
        },
        {
          title: '目的市',
          width: 100,
          dataIndex: 'toCityName'
        },
        {
          title: '合同运费',
          width: 100,
          dataIndex: 'contractAmt'
        },
        {
          title: '附加费用',
          width: 100,
          dataIndex: 'attachAmt'
        },
        {
          title: '备注',
          width: 300,
          tooltip: true,
          dataIndex: 'descr'
        },
        {
          title: '创建时间',
          width: 170,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 60,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
          params.startCreateTime = params.rangeDate[0].format('YYYY-MM-DD')
          params.endCreateTime = params.rangeDate[1].format('YYYY-MM-DD')
        }
        delete params.rangeDate
        return []
        /*return listInvoiceShipAssginPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listInvoiceShipAssginPage catch ', err)
          })*/
      },
      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: {
          show: true, clear: () => {
            this.selectedRowKeys = []
          }
        },
        rowSelection: {
          type: this.type,
          selectedRowKeys: this.selectedRowKeys,
          onChange: this.onSelectChange
        }
      },
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    handleAdd () {
      if (this.selectedRowKeys.length === 0) {
        this.$message.warning('请选择结算单')
        return
      }
      this.$router.push({ path: '/taxinvoice/taxinvoiceadd', query: {assignIds : this.selectedRowKeys.join(',')} })
    },
    handleExport () {

    },
    searchTax () {
      this.$router.push({ path: '/taxinvoice/taxinvoicelist' })
    },
    lookOrder (record) {
      this.$router.push({ path: '/transorder/carassign/edit?assignId=' + record.assignId })
    },
    addOrDelete (key) {
      if (this.selectedRowKeys.length === 0) {
        this.$message.warning('请选择结算单')
        return
      }
      this.basketloading = true
      /*addOrDeleteBasket(this.selectedRowKeys, {isAdd: key}).then(res => {
        this.basketloading = false
        this.refreshTable(key === '0' ? '1' : '0')
      }).catch(err => {
        this.basketloading = false
        console.log('addOrDeleteBasket catch ', err)
      })*/
    },
    tabCallback (key) {
      this.defaultActiveKey = key
      this.refreshTable(key)
    },
    refreshTable(key) {
      this.queryParam.isAdd = key
      if (key === '0') {
        this.$refs.unTable.clearSelected()
        this.$refs.unTable.refresh(true)
      } else {
        this.$refs.table.clearSelected()
        this.$refs.table.refresh(true)
      }
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
