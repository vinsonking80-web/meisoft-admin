<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="协议编号">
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
                <a-button type="primary" @click="refreshTable(queryParam.sceneStatus)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {sceneStatus : '0'}">重置</a-button>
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
      <a-tabs :defaultActiveKey="queryParam.sceneStatus" @change="tabCallback">
        <a-tab-pane tab="未进场" key="0">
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

            <template slot="corp" slot-scope="text, record">
              <WInfo :record="record"></WInfo>
            </template>

            <template slot="carinfo" slot-scope="text, record">
              <CInfo :record="record"></CInfo>
            </template>

            <template slot="road" slot-scope="text, record">
              <LInfo :record="record"></LInfo>
            </template>

            <template slot="payinfo" slot-scope="text, record">
              <PInfo :record="record"></PInfo>
            </template>

            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="handleEdit(record)">进场安检</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-tab-pane tab="已进场" key="1">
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

            <template slot="corp" slot-scope="text, record">
              <WInfo :record="record"></WInfo>
            </template>

            <template slot="carinfo" slot-scope="text, record">
              <CInfo :record="record"></CInfo>
            </template>

            <template slot="road" slot-scope="text, record">
              <LInfo :record="record"></LInfo>
            </template>

            <template slot="payinfo" slot-scope="text, record">
              <PInfo :record="record"></PInfo>
            </template>

            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="handleEdit(record)">签订合同</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-tab-pane tab="已出场" key="2">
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

            <template slot="corp" slot-scope="text, record">
              <WInfo :record="record"></WInfo>
            </template>

            <template slot="carinfo" slot-scope="text, record">
              <CInfo :record="record"></CInfo>
            </template>

            <template slot="road" slot-scope="text, record">
              <LInfo :record="record"></LInfo>
            </template>

            <template slot="payinfo" slot-scope="text, record">
              <PInfo :record="record"></PInfo>
            </template>

            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="handleEdit(record)">签订合同</a>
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
import { listSceneAssginPage, } from '@/api/operate/assgin'
import WInfo from '@/views/operate/assgin/components/WInfo';
import CInfo from '@/views/operate/assgin/components/CInfo';
import LInfo from '@/views/operate/assgin/components/LInfo';
import PInfo from '@/views/operate/assgin/components/PInfo';

export default {
  name: 'CarSceneList',
  components: {
    WInfo,
    CInfo,
    LInfo,
    PInfo,
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {sceneStatus : '0'},
      downloading: false,
      // 表头
      columns: [
        {
          title: '序号',
          width: 60,
          align: 'center',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '线路信息',
          width: 260,
          scopedSlots: { customRender: 'road' }
        },
        {
          title: '车辆信息',
          width: 200,
          scopedSlots: { customRender: 'carinfo' }
        },
        {
          title: '结算信息',
          width: 150,
          scopedSlots: { customRender: 'payinfo' }
        },
        {
          title: '制单信息',
          width: 260,
          scopedSlots: { customRender: 'corp' }
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 80,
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
        return listSceneAssginPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listSceneAssginPage catch ', err)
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
    handleEdit (record) {
      this.$router.push({ path: '/transorder/carsceneedit?assignId=' + record.assignId })
    },
    handleExport() {

    },
    tabCallback (key) {
      this.queryParam.sceneStatus = key
      this.refreshTable(key)
    },
    refreshTable(key) {
      this.queryParam.sceneStatus = key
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
