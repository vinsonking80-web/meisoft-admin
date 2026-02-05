<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="企业类型">
                <a-select v-model="queryParam.typeId" placeholder="请选择企业类型">
                  <a-select-option v-for="corpType in corpTypeData" :key="corpType.typeId">{{corpType.typeName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="企业名称">
                <a-input v-model="queryParam.corpName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="7" :sm="20">
              <a-form-item label="注册日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <a-col :md="5 || 16" :sm="16">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="refreshTable(queryParam.checked)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = { checked: '0' }">重置</a-button>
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

      <a-tabs :activeKey="queryParam.checked" @change="tabCallback">
        <a-tab-pane tab="未审核" key="0">
          <s-table
            ref="table0"
            size="small"
            rowKey="corpId"
            bordered
            :columns="columns"
            :data="loadData"
            :alert="options.alert"
            :rowSelection="options.rowSelection"
            class="pro-table ellipsis nowrap fixed">

            <span slot="serial" slot-scope="text, record, index">
              {{ index + 1 }}
            </span>
            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="handleEdit(record)">审核</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-tab-pane tab="已审核" key="1">
          <s-table
            ref="table1"
            size="small"
            rowKey="corpId"
            bordered
            :columns="columns"
            :data="loadData"
            :alert="options.alert"
            :rowSelection="options.rowSelection"
            class="pro-table ellipsis nowrap fixed">
            <span slot="serial" slot-scope="text, record, index">
              {{ index + 1 }}
            </span>
            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="handleEdit(record)">详情</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-tab-pane tab="已打回" key="2">
          <s-table
            ref="table2"
            size="small"
            rowKey="corpId"
            bordered
            :columns="columns"
            :data="loadData"
            :alert="options.alert"
            :rowSelection="options.rowSelection"
            class="pro-table ellipsis nowrap fixed">
            <span slot="serial" slot-scope="text, record, index">
              {{ index + 1 }}
            </span>
            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="handleEdit(record)">详情</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
      </a-tabs>
    </a-card>

    <CorpInfocheckEdit ref="corpInfocheckEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listCorpcheckPage} from '@/api/basic/corpinfo'
import { listCorpTypeAll } from '@/api/basic/corptype'
import {mapGetters} from 'vuex'
import CorpInfocheckEdit from "./CorpInfocheckEdit";

export default {
  name: 'CorpInfocheckList',
  components: {
    CorpInfocheckEdit,
    STable
  },
  data () {
    return {
      mdl: {},
      corpTypeData: [],
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      // 查询参数
      queryParam: {
        checked: '0'
      },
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
          title: '企业类型',
          fixed: 'left',
          width: 100,
          dataIndex: 'typeName'
        },
        {
          title: '企业名称',
          fixed: 'left',
          width: 200,
          dataIndex: 'corpName'
        },
        {
          title: '联系人',
          width: 100,
          dataIndex: 'rexman'
        },
        {
          title: '联系电话',
          width: 100,
          dataIndex: 'mobile'
        },
        {
          title: '所在城市',
          width: 100,
          dataIndex: 'cityName'
        },
        {
          title: '详细地址',
          width: 300,
          dataIndex: 'address'
        },
        {
          title: '创建时间',
          width: 150,
          dataIndex: 'createTime'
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
        return listCorpcheckPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listCorpcheckPage catch ', err)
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
  computed: {
    ...mapGetters(['checkStatusEnum'])
  },
  mounted () {
    this.$nextTick(() => {
      this.listCorpType ()
    })
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    handleEdit (record) {
      this.$refs.corpInfocheckEdit.open(record.corpId)
    },
    tabCallback (key) {
      this.queryParam.checked = key
      this.refreshTable(key)
    },
    refreshTable(key) {
      if (key === '0') {
        if (!this.$refs.table0) {
          return
        }
        this.$refs.table0.clearSelected()
        this.$refs.table0.refresh(true)
      } else if (key === '1') {
        if (!this.$refs.table1) {
          return
        }
        this.$refs.table1.clearSelected()
        this.$refs.table1.refresh(true)
      } else{
        if (!this.$refs.table2) {
          return
        }
        this.$refs.table2.clearSelected()
        this.$refs.table2.refresh(true)
      }
    },
    listCorpType () {
      listCorpTypeAll().then(res => {
        this.corpTypeData = res.data
      }).catch(err => {
        console.log('listCorpTypeAll catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
