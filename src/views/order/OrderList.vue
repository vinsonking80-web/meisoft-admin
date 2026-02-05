<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="订单编号">
                <a-input v-model="queryParam.orderId" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="客户单号">
                <a-input v-model="queryParam.waybillNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="始发城市">
                <a-input v-model="queryParam.fromcityName" placeholder=""/>
              </a-form-item>
            </a-col>
          </a-row>
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="目的城市">
                <a-input v-model="queryParam.tocityName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <corp-select-form
                label="货主公司"
                :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
                requiredMessages="请输入货主公司"
                required
              />
            </a-col>
            <a-col :md="8" :sm="24">
                <a-form-item label="订单日期">
                  <a-range-picker
                    style="width: 100%"
                    v-model="queryParam.rangeDate"
                    format="YYYY-MM-DD"
                  />
                </a-form-item>
            </a-col>
          </a-row>
          <a-row :gutter="48">
            <a-col :md="8" :sm="24"></a-col>
            <a-col :md="8" :sm="24"></a-col>
            <a-col :md="8" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'right'} || {} ">
                <a-button type="primary" @click="searchTable">查询</a-button>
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
        <a-dropdown>
          <a-menu slot="overlay" @click="handleDownloadTemplate">
            <a-menu-item key="1">
              <a-icon type="download" />
              下载模板
            </a-menu-item>
          </a-menu>
          <a-button type="primary" icon="import" @click="openUpload">导入</a-button>
        </a-dropdown>
      </div>

      <s-table
        ref="table"
        size="default"
        rowKey="orderId"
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

        <template slot="road" slot-scope="text, record">
          <LInfo :record="record"></LInfo>
        </template>

        <template slot="goods" slot-scope="text, record">
          <PInfo :record="record"></PInfo>
        </template>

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

    <OrderAdd ref="orderAdd" @handleOk="$refs.table.refresh(true)"/>
    <OrderEdit ref="orderEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listOrderPage, deleteOrderById } from '@/api/order/order'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"
import WInfo from '@/views/order/components/WInfo';
import LInfo from '@/views/order/components/LInfo';
import PInfo from '@/views/order/components/PInfo';
import OrderAdd from "./OrderAdd";
import OrderEdit from "./OrderEdit";

export default {
  name: 'OrderList',
  components: {
    CorpSelectForm,
    OrderAdd,
    OrderEdit,
    WInfo,
    LInfo,
    PInfo,
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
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
          title: '制单信息',
          width: 290,
          scopedSlots: { customRender: 'corp' }
        },
        {
          title: '线路信息',
          width: 260,
          scopedSlots: { customRender: 'road' }
        },
        {
          title: '货物信息',
          width: 250,
          scopedSlots: { customRender: 'goods' }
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
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
            params.startTime = params.rangeDate[0].format('YYYY-MM-DD')
            params.endTime = params.rangeDate[1].format('YYYY-MM-DD')
        }
        delete params.rangeDate
        return listOrderPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listOrderPage catch ', err)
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
      this.$refs.orderAdd.open()
    },
    handleEdit (record) {
      this.$refs.orderEdit.open(record.orderId)
    },
    handleDelete (record) {
      deleteOrderById(record.orderId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteOrderById catch ', err)
      })
    },
    handleExport () {

    },
    handleDownloadTemplate () {

    },
    openUpload () {

    },
    searchTable() {
      this.$refs.table.refresh(true)
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
