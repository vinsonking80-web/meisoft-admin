<template>
  <div>
    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="企业名称">
                <a-input v-model="queryParam.corpName" placeholder=""/>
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
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {isAdd : '0', isAssgin: '0'}">重置</a-button>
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
            rowKey="invoiceId"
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
import store from '@/store'
import { STable } from '@/components'
import { listTaxinvoicePage, deleteTaxinvoiceById } from '@/api/tax/taxinvoice'

export default {
  name: 'TaxinvoiceList',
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
          title: '企业名称',
          width: 200,
          tooltip: true,
          fixed: 'left',
          dataIndex: 'corpName'
        },
        {
          title: '发票抬头',
          width: 300,
          tooltip: true,
          dataIndex: 'unitName'
        },
        {
          title: '纳税人识别号',
          width: 150,
          dataIndex: 'taxNo'
        },
        {
          title: '开票时间',
          width: 150,
          dataIndex: 'invoiceTime'
        },
        {
          title: '发票号码',
          width: 150,
          dataIndex: 'invoiceNo'
        },
        {
          title: '开票金额',
          width: 100,
          dataIndex: 'invoiceAmt'
        },
        {
          title: '备注',
          width: 300,
          tooltip: true,
          dataIndex: 'descr'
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
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
            params.startCreateTime = params.rangeDate[0].format('YYYY-MM-DD')
            params.endCreateTime = params.rangeDate[1].format('YYYY-MM-DD')
        }
        return listTaxinvoicePage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listTaxinvoicePage catch ', err)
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
    returnBack () {
      this.$router.push({ path: '/taxinvoice/taxassignlist' })
    },
    handleExport () {

    },
    handleEdit (record) {
      this.$router.push({ path: '/taxinvoice/taxinvoiceedit?invoiceId=' + record.invoiceId })
    },
    handleDelete (record) {
      deleteTaxinvoiceById(record.invoiceId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteTaxinvoiceById catch ', err)
      })
    }
  }
}
</script>
