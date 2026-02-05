<template>
  <div>
    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
                  <a-form-item label="派遣单号">
                    <a-input v-model="queryParam.assignId" placeholder=""/>
                  </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="客户单号">
                <a-input v-model="queryParam.waybillNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
                  <a-form-item label="车牌号码">
                    <a-input v-model="queryParam.carNo" placeholder=""/>
                  </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="始发城市">
                <a-input v-model="queryParam.fromcityName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="目的城市">
                <a-input v-model="queryParam.aimscityName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="车辆车型">
                <a-input v-model="queryParam.typeName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="车辆车长">
                <a-input v-model="queryParam.lengthName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="制单日期">
                  <a-range-picker
                    style="width: 100%"
                    v-model="queryParam.rangeDate"
                    format="YYYY-MM-DD"
                  />
              </a-form-item>
            </a-col>

            <a-col :md="!advanced && 8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="advanced && { float: 'right', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {isAdd : '0', isAssgin: '0'}">重置</a-button>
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
        <a-button type="primary" icon="plus" @click="returnBack()">返回</a-button>
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
      </div>
          <s-table
            ref="table"
            size="small"
            rowKey="assignId"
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

            <template slot="carinfo" slot-scope="text, record">
              <CInfo :record="record"></CInfo>
            </template>

            <template slot="road" slot-scope="text, record">
              <LInfo :record="record"></LInfo>
            </template>

            <template slot="payinfo" slot-scope="text, record">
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
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listAssginPage, deleteAssginById } from '@/api/operate/assgin'
import WInfo from '@/views/operate/assgin/components/WInfo';
import CInfo from '@/views/operate/assgin/components/CInfo';
import LInfo from '@/views/operate/assgin/components/LInfo';
import PInfo from '@/views/operate/assgin/components/PInfo';

export default {
  name: 'AssginList',
  components: {
    WInfo,
    CInfo,
    LInfo,
    PInfo,
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: true,
      downloading: false,
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
        {
          title: '序号',
          width: 60,
          align: 'center',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '线路信息',
          width: 260,
          scopedSlots: { customRender: 'road' }
        },
        {
          title: '车辆信息',
          width: 200,
          scopedSlots: { customRender: 'carinfo' }
        },
        {
          title: '结算信息',
          width: 150,
          scopedSlots: { customRender: 'payinfo' }
        },
        {
          title: '制单信息',
          width: 260,
          scopedSlots: { customRender: 'corp' }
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
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
            params.startCreateTime = params.rangeDate[0].format('YYYY-MM-DD')
            params.endCreateTime = params.rangeDate[1].format('YYYY-MM-DD')
        }
        return listAssginPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listAssginPage catch ', err)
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
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    returnBack () {
      this.$router.push({ path: '/operate/order/list' })
    },
    handleExport () {

    },
    handleEdit (record) {
      this.$router.push({ path: '/operate/assign/edit?assignId=' + record.assignId })
    },
    handleDelete (record) {
      deleteShipAssginById(record.assignId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteAssginById catch ', err)
      })
    }
  }
}
</script>
