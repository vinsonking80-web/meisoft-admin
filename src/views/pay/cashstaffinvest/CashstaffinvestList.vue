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
              <a-form-item label="员工姓名">
                <a-input v-model="queryParam.staffName" placeholder=""/>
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
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="staffId"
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
            <a @click="handleEdit(record)">查看流水</a>
          </template>
        </span>
      </s-table>
    </a-card>
  </div>
</template>

<script>
  import moment from 'moment'
  import store from '@/store'
  import { STable } from '@/components'
  import { listStaffPage} from '@/api/basic/staffinfo'
  import {mapGetters} from 'vuex'

  export default {
    name: 'CashstaffinvestList',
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
            title: '序号',
            width: 60,
            align: 'center',
            fixed: 'left',
            scopedSlots: { customRender: 'serial' }
          },
          {
            title: '企业名称',
            fixed: 'left',
            width: 200,
            dataIndex: 'corpName'
          },
          {
            title: '员工名称',
            fixed: 'left',
            width: 100,
            dataIndex: 'staffName'
          },
          {
            title: '电话',
            fixed: 'left',
            width: 100,
            dataIndex: 'mobile'
          },
          {
            title: '余额',
            width: 100,
            dataIndex: 'balanceAmt'
          },
          {
            title: '冻结状态',
            width: 100,
            dataIndex: 'freezeStatus',
            customRender: val => {
              if (val.type === this.freezeStatusEnum.confirm.type) {
                return <a-tag color="red">{val.descr}</a-tag>
              } else {
                return <a-tag color="green">{val.descr}</a-tag>
              }
            }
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
          return listStaffPage(params)
            .then(res => {
              return res.data
            }).catch(err => {
              console.log('listStaffPage catch ', err)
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
        },
        downloading: false
      }
    },
    computed: {
      ...mapGetters(['freezeStatusEnum'])
    },
    created () {
      //初始化组件获取查询缓存
      if(store.getters.pageQueryParam.has(this.$route.path)) {
        this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
      }
    },
    methods: {
      handleEdit (record) {
        this.$router.push({ path: '/cashstaffinvest/cashstaffinvestedit', query: {staffId: record.staffId, corpName: record.corpName, staffName: record.staffName} })
      },
      handleExport () {

      },
      onSelectChange (selectedRowKeys, selectedRows) {
        this.selectedRowKeys = selectedRowKeys
        this.selectedRows = selectedRows
      }
    }
  }
</script>
