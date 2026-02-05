<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="园区名称">
                <a-input v-model="queryParam.parkName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="所在城市">
                <a-input v-model="queryParam.cityName" placeholder=""/>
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
        rowKey="parkId"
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

    <LogisticsparkAdd ref="logisticsparkAdd" @handleOk="$refs.table.refresh(true)"/>
    <LogisticsparkEdit ref="logisticsparkEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import {mapGetters} from 'vuex'
import { listLogisticsparkPage, deleteLogisticsparkById } from '@/api/basic/logisticspark'
import LogisticsparkAdd from "./LogisticsparkAdd";
import LogisticsparkEdit from "./LogisticsparkEdit";

export default {
  name: 'FeeList',
  components: {
    LogisticsparkAdd,
    LogisticsparkEdit,
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      downloading: false,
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
          title: '园区名称',
          dataIndex: 'parkName',
          width: 200
        },
        {
          title: '联系人',
          dataIndex: 'rexman',
          width: 100
        },
        {
          title: '联系电话',
          dataIndex: 'mobile',
          width: 120
        },
        {
          title: '城市',
          dataIndex: 'cityName',
          width: 150
        },
        {
          title: '联系地址',
          dataIndex: 'address',
          width: 300
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          width: 160
        },
        {
          title: '审核状态',
          width: 80,
          dataIndex: 'checkStatus',
          fixed: 'right',
          customRender: (val, record) => {
            if (val === this.checkStatusEnum.back.type) {
              return <a-tag color="red">{record.checkStatusDescr}</a-tag>
            } else {
              return <a-tag color="green">{record.checkStatusDescr}</a-tag>
            }
          }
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
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        return listLogisticsparkPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listLogisticsparkPage catch ', err)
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
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    handleAdd () {
      this.$refs.logisticsparkAdd.open()
    },
    handleEdit (record) {
      this.$refs.logisticsparkEdit.open(record.parkId)
    },
    handleDelete (record) {
      deleteFeeById(record.parkId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteFeeById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
