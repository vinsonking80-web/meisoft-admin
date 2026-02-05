<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="合同编号">
                <a-input v-model="queryParam.contractNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="车牌号码">
                <a-input v-model="queryParam.carNo" placeholder=""/>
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
                <a-button type="primary" @click="refreshTable(queryParam.attachStatus)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {attachStatus : '0'}">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
      </div>

      <a-tabs :defaultActiveKey="queryParam.attachStatus" @change="tabCallback">
        <a-tab-pane tab="未回单确认" key="0">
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
                <a @click="handleEdit(record)">回单签收</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-tab-pane tab="已回单确认" key="1">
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
                <a @click="handleEdit(record)">回单签收</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listHostReceipPage } from '@/api/operate/assgin'
import moment from 'moment'

export default {
  name: 'CarReceiptList',
  components: {
    STable,
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {attachStatus : '0'},
      downloading: false,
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
          title: '类型',
          width: 80,
          fixed: 'left',
          dataIndex: 'typeName'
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
          title: '合同编号',
          width: 150,
          fixed: 'left',
          dataIndex: 'contractNo'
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
          dataIndex: 'custingAmt'
        },
        {
          title: '附加费用',
          width: 100,
          dataIndex: 'custattachAmt'
        },
        {
          title: '备注',
          width: 300,
          dataIndex: 'descr'
        },
        {
          title: '创建时间',
          width: 170,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '更新时间',
          width: 170,
          dataIndex: 'lastUpdateTime',
          sorter: true
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 100,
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
        return listHostReceipPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listHostReceipPage catch ', err)
          })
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
      }
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    moment,
    handleEdit (record) {
      this.$router.push({ path: '/transorder/carreceiptedit?assignId=' + record.assignId })
    },
    handleExport () {

    },
    tabCallback (key) {
      this.queryParam.attachStatus = key
      this.refreshTable(key)
    },
    refreshTable(key) {
      this.queryParam.attachStatus = key
      if (key === '0') {
        if (!this.$refs.unTable) {
          return
        }
        this.$refs.unTable.clearSelected()
        this.$refs.unTable.refresh(true)
      } else {
        if (!this.$refs.table) {
          return
        }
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
<style scoped lang='less'>

  .map-container {
    height: calc(100vh - 55px - 48px - 60px);
  }

</style>
