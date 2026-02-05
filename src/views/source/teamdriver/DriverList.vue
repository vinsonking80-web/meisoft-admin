<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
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
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button type="primary" icon="plus" @click="handleAdd()">新建</a-button>
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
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

        <span slot="serial" slot-scope="text, record, index">
          {{ index + 1 }}
        </span>

        <span slot="action" slot-scope="text, record">
          <template>
            <a @click="handleEdit(record)">编辑</a>
            <a-divider type="vertical" />
          </template>
          <a-dropdown>
            <a class="ant-dropdown-link">
              更多 <a-icon type="down" />
            </a>
            <a-menu slot="overlay">
              <a-menu-item>
                <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认删除 {{record.name}} 吗?</p>
                    </template>
                    <a href="#">删除</a>
                 </a-popconfirm>
              </a-menu-item>
            </a-menu>
          </a-dropdown>
        </span>
      </s-table>
    </a-card>
  </div>
</template>

<script>
import moment from 'moment'
import store from '@/store'
import { STable } from '@/components'
import { listDriverPage, deleteDriverById } from '@/api/basic/driver'

export default {
  name: 'DriverList',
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
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '车牌号码',
          fixed: 'left',
          width: 100,
          dataIndex: 'carNo'
        },
        {
          title: '车型',
          width: 90,
          dataIndex: 'typeName'
        },
        {
          title: '车长',
          width: 90,
          dataIndex: 'lengthName'
        },
        {
          title: '司机姓名',
          width: 160,
          dataIndex: 'driverName'
        },
        {
          title: '手机号码',
          width: 200,
          dataIndex: 'mobile'
        },
        {
          title: '身份证号',
          width: 200,
          dataIndex: 'identitylicenseNo'
        },
        {
          title: '所属城市',
          width: 150,
          dataIndex: 'areaName'
        },
        {
          title: '详细地址',
          width: 300,
          dataIndex: 'address'
        },
        {
          title: '创建时间',
          width: 200,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '更新时间',
          width: 200,
          dataIndex: 'lastUpdateTime',
          sorter: true
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 200,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        return listDriverPage(params)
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
    handleAdd () {
      this.$router.push({ path: '/drivermanager/driveradd' })
    },
    handleEdit (record) {
      this.$router.push({ path: '/drivermanager/driveredit?driverId=' + record.driverId })
    },
    handleDelete (record) {
      deleteDriverById(record.driverId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteDriverById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
