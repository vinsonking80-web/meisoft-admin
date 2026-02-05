<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <car-select-form
                label="车牌号码"
                :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
                requiredMessages="请输入车牌号码"
                required
              />
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="始发城市">
                <a-input v-model="queryParam.fromCity" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="目的城市">
                <a-input v-model="queryParam.toCity" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6 || 20" :sm="20">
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
        rowKey="carroadId"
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
                      <p>确认删除 {{record.carroadName}} 吗?</p>
                    </template>
                    <a href="#">删除</a>
                 </a-popconfirm>
              </a-menu-item>
            </a-menu>
          </a-dropdown>
        </span>
      </s-table>
    </a-card>

    <carroad-add ref="carroadAdd" @handleOk="$refs.table.refresh(true)"/>
    <carroad-edit ref="carroadEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listCarroadPage, deleteCarroadById } from '@/api/basic/carroad'
import CarSelectForm from "@/views/components/car/CarSelectForm"
import CarroadAdd from "./CarroadAdd";
import CarroadEdit from "./CarroadEdit";

export default {
  name: 'CarroadList',
  components: {
    CarroadEdit,
    CarroadAdd,
    CarSelectForm,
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
          width: 110,
          fixed: 'left',
          sorter: true,
          dataIndex: 'carNo'
        },
        {
          title: '起发市',
          width: 110,
          fixed: 'left',
          sorter: true,
          dataIndex: 'fromCityName'
        },
        {
          title: '目的市',
          width: 110,
          sorter: true,
          dataIndex: 'toCityName'
        },
        {
          title: '描述',
          sorter: true,
          dataIndex: 'descr'
        },
        {
          title: '创建人',
          width: 100,
          sorter: true,
          dataIndex: 'createPerson',
        },
        {
          title: '创建时间',
          width: 160,
          sorter: true,
          dataIndex: 'createTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 130,
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        return listCarroadPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listCarroadPage catch ', err)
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
      this.$refs.carroadAdd.open()
    },
    handleEdit (record) {
      this.$refs.carroadEdit.open(record.carroadId)
    },
    handleDelete (record) {
      deleteCarroadById(record.carroadId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteCarroadById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
