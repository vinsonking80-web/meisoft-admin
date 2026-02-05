<template>
    <div>
      <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="登录名">
                <a-input v-model="queryParam.loginName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="姓名">
                <a-input v-model="queryParam.userName" placeholder=""/>
              </a-form-item>
            </a-col>

            <template v-if="advanced">
              <a-col :md="8" :sm="24">
                <a-form-item label="访问地址">
                  <a-input v-model="queryParam.targetAddress" placeholder=""/>
                </a-form-item>
              </a-col>

              <a-col :md="8" :sm="24">
                <a-form-item label="客户端">
                  <a-input v-model="queryParam.serviceId" placeholder=""/>
                </a-form-item>
              </a-col>

              <a-col :md="8" :sm="24">
                <a-form-item label="访问日期">
                  <a-range-picker
                    style="width: 100%"
                    v-model="queryParam.rangeRegDate"
                    format="YYYY-MM-DD"
                  />
                </a-form-item>
              </a-col>
            </template>

            <a-col :md="!advanced && 8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="advanced && { float: 'right', overflow: 'hidden' } || {} ">
                <a-button type="primary" htmlType="submit" @click="search()">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => {queryParam = {}; startAccessTime = null; endAccessTime = null }">重置</a-button>
                <a @click="toggleAdvanced" style="margin-left: 8px">
                  {{ advanced ? '收起' : '展开' }}
                  <a-icon :type="advanced ? 'up' : 'down'"/>
                </a>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
      </a-card>

      <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-dropdown v-if="selectedRowKeys.length > 0">
          <a-menu slot="overlay">
            <a-menu-item key="1">
              <a-popconfirm @confirm="handleBatchDelete()" okText="是" cancelText="否">
                <template slot="title">
                  <p>确认删除吗?</p>
                </template>
                <a href="javascript: void(0)"><a-icon type="delete" />  删除</a>
              </a-popconfirm>
            </a-menu-item>
          </a-menu>
          <a-button style="margin-left: 8px">
            批量操作 <a-icon type="down" />
          </a-button>
        </a-dropdown>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="logId"
        bordered
        :columns="columns"
        :data="loadData"
        :alert="options.alert"
        :rowSelection="options.rowSelection"
        class="pro-table ellipsis nowrap fixed"
      >

        <span slot="action" slot-scope="text, record">
          <template>
            <a @click="handleDetail(record)">查看</a>
            <a-divider type="vertical" />
          </template>
          <template>
            <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
              <template slot="title">
                <p>确认删除吗?</p>
              </template>
              <a href="#">删除</a>
            </a-popconfirm>
          </template>
        </span>
      </s-table>
      </a-card>
    </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listServiceAccessLogPage, deleteServiceAccessLogByIds } from '@/api/logger/accesslog'

export default {
  name: 'AccessLogList',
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
          title: '登录名',
          width: 100,
          dataIndex: 'loginName',
          fixed: 'left',
          tooltip: true
        },
        {
          title: '姓名',
          width: 100,
          dataIndex: 'userName',
          fixed: 'left',
          tooltip: true
        },
        {
          title: '请求方式',
          width: 90,
          dataIndex: 'method'
        },
        {
          title: '执行时间(毫秒)',
          width: 130,
          dataIndex: 'runTime'
        },
        {
          title: '是否成功',
          width: 90,
          dataIndex: 'runSuccess',
          customRender: (text) => {
            if (text === '1') {
              return <a-tag color="blue">是</a-tag>
            }
            return <a-tag color="red">否</a-tag>
          }
        },
        {
          title: '客户端',
          width: 120,
          dataIndex: 'serviceId',
          tooltip: true
        },
        {
          title: '访问地址',
          width: 300,
          dataIndex: 'targetAddress',
          tooltip: true
        },
        {
          title: '访问IP',
          width: 120,
          dataIndex: 'sourceIp',
          tooltip: true
        },
        {
          title: '浏览器',
          width: 100,
          dataIndex: 'browser',
          tooltip: true
        },
        {
          title: '版本号',
          width: 120,
          dataIndex: 'browserVersion',
          tooltip: true
        },
        {
          title: '访问平台',
          width: 100,
          dataIndex: 'platform',
          tooltip: true
        },
        {
          title: '访问时间',
          width: 160,
          dataIndex: 'accessTime',
          tooltip: true
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 120,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam',{path: this.$route.path, queryParam: this.queryParam})
        const params = Object.assign(parameter, this.queryParam)
        if (Array.isArray(params.rangeRegDate) && params.rangeRegDate.length === 2) {
          params.startAccessTime = params.rangeRegDate[0].format('YYYY-MM-DD')
          params.endAccessTime = params.rangeRegDate[1].format('YYYY-MM-DD')
        }
        return listServiceAccessLogPage(params).then(res => {
            return res.data
          }).catch(err => {
              console.log('listServiceAccessLogPage catch ', err)
          })
      },
      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: { show: true, clear: () => { this.selectedRowKeys = [] } },
        rowSelection: {
          selectedRowKeys: this.selectedRowKeys,
          onChange: this.onSelectChange
        }
      },
      optionAlertShow: false
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path);
    }
  },
  mounted () {
    this.$nextTick(() => {

    })
  },
  methods: {
    search() {
      this.$refs.table.refresh(true)
    },
    handleDelete (record) {
      deleteServiceAccessLogByIds([record.logId]).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteServiceAccessLogByIds catch ', err)
      })
    },
    handleBatchDelete() {
      if (this.selectedRowKeys.length === 0) {
        return
      }
      deleteServiceAccessLogByIds(this.selectedRowKeys).then(res => {
        this.$refs.table.refresh(true)
        this.$refs.table.updateSelect([], [])
        this.onSelectChange([],[])
      }).catch(err => {
        console.log('deleteServiceAccessLogByIds catch ', err)
      })
    },
    handleDetail (record) {
      this.$router.push({path: '/iam/log/accesslog/detail', query: {logId: record.logId}})
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    }
  }
}
</script>
