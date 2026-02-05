<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="合同名称">
                <a-input v-model="queryParam.contractName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="合同编码">
                <a-input v-model="queryParam.contractNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="7" :sm="20">
            <a-form-item label="登记日期">
              <a-range-picker
                style="width: 100%"
                v-model="queryParam.rangeDate"
                format="YYYY-MM-DD"
              />
            </a-form-item>
          </a-col>
            <a-col :md="5 || 16" :sm="16">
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
        rowKey="contractId"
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
                      <p>确认删除 {{record.contractName}} 吗?</p>
                    </template>
                    <a href="#">删除</a>
                 </a-popconfirm>
              </a-menu-item>
            </a-menu>
          </a-dropdown>
        </span>
      </s-table>
    </a-card>

    <OthercontractAdd ref="othercontractAdd" @handleOk="$refs.table.refresh(true)"/>
    <OthercontractEdit ref="othercontractEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listContractPage, deleteContractById } from '@/api/contract/othercontract'
import {mapGetters} from 'vuex'
import OthercontractAdd from "./OthercontractAdd";
import OthercontractEdit from "./OthercontractEdit";

export default {
  name: 'OthercontractList',
  components: {
    OthercontractAdd,
    OthercontractEdit,
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {},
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
          title: '合同类型',
          fixed: 'left',
          width: 100,
          dataIndex: 'contracttypeName'
        },
        {
          title: '合同编号',
          width: 110,
          dataIndex: 'contractNo'
        },
        {
          title: '合同名称',
          width: 150,
          dataIndex: 'contractName'
        },
        {
          title: '有效开始日期',
          width: 120,
          dataIndex: 'fromTime'
        },
        {
          title: '有效截止日期',
          width: 120,
          dataIndex: 'toTime'
        },
        {
          title: '描述',
          width: 300,
          dataIndex: 'descr'
        },
        {
          title: '创建时间',
          width: 200,
          dataIndex: 'createTime'
        },
        {
          title: '更新时间',
          width: 200,
          dataIndex: 'lastUpdateTime'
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
        return listContractPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listContractPage catch ', err)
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
      this.$refs.othercontractAdd.open()
    },
    handleEdit (record) {
      this.$refs.othercontractEdit.open(record.contractId)
    },
    handleDelete (record) {
      deleteContractById(record.contractId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteContractById catch ', err)
      })
    },
    handleExport() {

    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
