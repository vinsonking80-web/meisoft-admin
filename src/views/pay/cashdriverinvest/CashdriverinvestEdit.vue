<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="车牌号码">
                <a-input v-model="queryParam.carNo" v-if="!this.$route.query.carNo"/>
                <div v-if="this.$route.query.carNo">{{this.$route.query.carNo}}</div>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="司机姓名">
                <a-input v-model="queryParam.driverName" v-if="!this.$route.query.driverName"/>
                <div v-if="this.$route.query.driverName">{{this.$route.query.driverName}}</div>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="创建日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {driverId: this.$route.query.driverId}">重置</a-button>
                <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-popconfirm @confirm="handleFreeze()" okText="是" cancelText="否">
          <template slot="title">
            <p v-if="this.$route.query.driverName">确认冻结 {{$route.query.driverName}} 吗?</p>
            <p v-if="!this.$route.query.driverName">确认冻结 {{queryParam.driverName}} 吗?</p>
          </template>
          <a-button type="primary" icon="plus">冻结账号</a-button>
        </a-popconfirm>
        <a-popconfirm @confirm="handleUnfreeze()" okText="是" cancelText="否">
          <template slot="title">
            <p v-if="this.$route.query.driverName">确认解冻 {{$route.query.driverName}} 吗?</p>
            <p v-if="!this.$route.query.driverName">确认解冻 {{queryParam.driverName}} 吗?</p>
          </template>
          <a-button type="primary" icon="minus">解冻账号</a-button>
        </a-popconfirm>
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="driverinvestId"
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

      </s-table>
    </a-card>
  </div>
</template>

<script>
import moment from 'moment'
import store from '@/store'
import { STable } from '@/components'
import { listDriverinvestPage } from '@/api/pay/cashdriverinvest'
import { freezeDriver, unfreezeDriver } from '@/api/basic/driver'
import {mapGetters} from 'vuex'

export default {
  name: 'CashDriverinvestEdit',
  components: {
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      downloading: false,
      // 查询参数
      queryParam: {corpId: this.$route.query.corpId},
      // 表头
      columns: [
        {
          title: '序号',
          width: 60,
          align: 'center',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '订单类型',
          width: 90,
          dataIndex: 'type',
          customRender: (text) => {
            if (text) {
              return text.descr
            }
          }
        },
        {
          title: '交易类型',
          width: 90,
          dataIndex: 'tradetype'
        },
        {
          title: '金额',
          width: 100,
          dataIndex: 'investAmt'
        },
        {
          title: '描述',
          width: 300,
          dataIndex: 'descr'
        },
        {
          title: '创建人',
          width: 100,
          dataIndex: 'createPerson',
          sorter: true
        },
        {
          title: '创建时间',
          width: 170,
          dataIndex: 'createTime',
          sorter: true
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
        const params = Object.assign(parameter, this.queryParam)
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
          params.startCreateTime = params.rangeDate[0].format('YYYY-MM-DD')
          params.endCreateTime = params.rangeDate[1].format('YYYY-MM-DD')
        }
        delete params.rangeDate
        return listDriverinvestPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listDriverinvestPage catch ', err)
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
    ...mapGetters(['freezeStatusEnum'])
  },
  created () {
  },
  methods: {
    handleGoBack () {
      this.$router.push({ path: '/cashdriverinvest/cashdriverinvestlist' })
    },
    handleExport () {

    },
    handleFreeze () {
      const { driverId } = this.$route.query
      freezeDriver(driverId).then(res => {
         this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('freezeDriver catch ', err)
      })
    },
    handleUnfreeze () {
      const { driverId } = this.$route.query
      unfreezeDriver(driverId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('unfreezeDriver catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
