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
                <a-button type="primary" @click="refreshTable(queryParam.isAdd)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button type="primary" icon="select" @click="handleAdd()">指定车辆派车</a-button>
        <a-button type="primary" icon="cloud-upload" @click="lookCar()">发布货源</a-button>
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
        <a-button type="primary" icon="search" @click="searchCar()">查询派车单</a-button>
      </div>

      <a-tabs :defaultActiveKey="queryParam.isAdd" @change="tabCallback">
        <a-tab-pane tab="未选定明细" key="0">
          <s-table
            ref="unTable"
            size="small"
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
                <a @click="lookOrder(record)">详情</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-tab-pane tab="已选定明细" key="1">
          <s-table
            ref="table"
            size="small"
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
                <a @click="lookOrder(record)">详情</a>
              </template>
            </span>
          </s-table>
        </a-tab-pane>
        <a-button slot="tabBarExtraContent" type="primary" icon="plus" v-if="queryParam.isAdd === '0'" @click="addOrDelete('1')" :loading='basketloading'>加入篮子</a-button>
        <a-button slot="tabBarExtraContent" type="primary" icon="minus" v-if="queryParam.isAdd === '1'" @click="addOrDelete('0')" :loading='basketloading'>踢出篮子</a-button>
      </a-tabs>
    </a-card>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listAssignPage, addOrDeleteBasket } from '@/api/order/order'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"
import WInfo from '@/views/order/components/WInfo';
import LInfo from '@/views/order/components/LInfo';
import PInfo from '@/views/order/components/PInfo';

export default {
  name: 'OrderList',
  components: {
    CorpSelectForm,
    WInfo,
    LInfo,
    PInfo,
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      downloading: false,
      basketloading: false,
      // 查询参数
      queryParam: {isAdd : '0'},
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
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
            params.startTime = params.rangeDate[0].format('YYYY-MM-DD')
            params.endTime = params.rangeDate[1].format('YYYY-MM-DD')
        }
        delete params.rangeDate
        return listAssignPage(params)
          .then(res => {
             return res.data
          }).catch(err => {
             console.log('listAssignPage catch ', err)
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
      if (this.selectedRowKeys.length === 0) {
          this.$message.warning('请选择订单')
          return
      }
      this.$router.push({ path: '/operate/assign/add', query: {OrderIds : this.selectedRowKeys.join(',')} })
    },
    handleExport () {

    },
    searchCar () {
      this.$router.push({ path: '/operate/assign/list' })
    },
    lookCar () {
      if (this.selectedRowKeys.length === 0) {
          this.$message.warning('请选择订单')
          return
      }
      this.$router.push({ path: '/transorder/shiplookcaradd', query: {goodsOrderIds : this.selectedRowKeys.join(',')} })
    },
    lookOrder (record) {
      this.$router.push({ path: '/order/orderdetail?orderId=' + record.orderId })
    },
    addOrDelete (key) {
      if (this.selectedRowKeys.length === 0) {
          this.$message.warning('请选择订单')
          return
      }
      this.basketloading = true
      addOrDeleteBasket(this.selectedRowKeys, {isAdd: key}).then(res => {
         this.basketloading = false
         this.refreshTable(key === '0' ? '1' : '0')
      }).catch(err => {
         this.basketloading = false
         console.log('addOrDeleteBasket catch ', err)
      })
    },
    tabCallback (key) {
      this.queryParam.isAdd = key
      this.refreshTable(key)
    },
    refreshTable(key) {
      this.queryParam.isAdd = key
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
