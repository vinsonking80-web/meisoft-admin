<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="5" :sm="20">
              <a-form-item label="托运单号">
                <a-input v-model="queryParam.assignId" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="5" :sm="20">
              <a-form-item label="原始单号">
                <a-input v-model="queryParam.custNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="5" :sm="20">
              <a-form-item label="车牌号码">
                <a-input v-model="queryParam.carNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="上报时间">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.moneyreportTime"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row :gutter="48">
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="() => queryParam = {}" style="margin-right: 8px">重置</a-button>
                <a-button type="primary" @click="$refs.table.refresh(true)" style="margin-right: 8px">查询</a-button>
                <a-button type="primary" icon="download"  @click="handleExport" style="margin-right: 8px">导出</a-button>
                <a-button type="primary" icon="download" @click="recordExport">导出记录</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
       <div class="table-operator">
        <a-button type="primary" @click="moneyTag">未上报运单</a-button>
        <a-button style="margin-left: 8px;border: red solid 1px;color: red">已上报运单</a-button>
      </div>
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
            <a @click="handleDelete(record)">撤销上传</a>
            <a-divider type="vertical" />
          </template>
        </span>
      </s-table>
    </a-card>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listyesMoneyreportPage,cancelMoneyreport } from '@/api/operate/assgin'

export default {
  name: 'YesmoneyreportList',
  components: {
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
        {
          title: '托运单号',
          width: 190,
          dataIndex: 'assignId'
        },
        {
          title: '原始单号',
          width: 120,
          dataIndex: 'waybillNo'
        },
        {
          title: '牌照类型',
          width: 100,
          dataIndex: 'colorName'
        },
        {
          title: '车牌号码',
          width: 100,
          dataIndex: 'carNo'
        },
        {
          title: '结算单号',
          width: 120,
          dataIndex: 'balmId'
        },
        {
          title: '金额',
          width: 100,
          align: 'right',
          dataIndex: 'contractAmt'
        },
        {
          title: '上报时间',
          width: 160,
          align: 'center',
          dataIndex: 'moneyreportTime'
        },
        {
          title: '所属公司',
          width: 120,
          dataIndex: 'corpName',
        },
        {
          title: '制单时间',
          width: 160,
          dataIndex: 'createTime'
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

        return listyesMoneyreportPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listyesMoneyreportPage catch ', err)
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
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    handleDelete (record) {
      cancelMoneyreport(record.assignId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('cancelMoneyreport catch ', err)
      })
    },
    handleExport () {

    },
    recordExport () {

    },
    moneyTag(){
      this.$router.push({ path: '/supervision/nosmoneyreport/list' })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
