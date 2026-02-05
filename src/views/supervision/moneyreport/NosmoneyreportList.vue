<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="5" :sm="24">
              <a-form-item label="托运单号">
                <a-input v-model="queryParam.assignId" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="5" :sm="24">
              <a-form-item label="原始单号">
                <a-input v-model="queryParam.custNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="5" :sm="24">
              <a-form-item label="车牌号码">
                <a-input v-model="queryParam.carNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="制单日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.createTime"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row :gutter="48">
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="() => queryParam = {}" style="margin-right: 8px">重置</a-button>
                <a-button type="primary" @click="$refs.table.refresh(true)" style="margin-right: 8px">查询</a-button>
                <a-button type="primary" icon="plus"  @click="handleUpload" style="margin-right: 8px">批量上报</a-button>
                <a-button type="primary" icon="download"  @click="handleExport" style="margin-right: 8px">导出</a-button>
                <a-button type="primary" icon="download" @click="recordExport">导出记录</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
       <div class="table-operator">
        <a-button style="margin-left: 8px;border: red solid 1px;color: red">未上报运单</a-button>
        <a-button type="primary" @click="moneyTag">已上报运单</a-button>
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
        <span slot="action" slot-scope="text, record">
          <a href="javascript: void(0)" @click="handleDetail(record)">详情</a>
        </span>
      </s-table>
    </a-card>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listnosMoneyreportPage,uploadMoneyreport } from '@/api/operate/assgin'
import { downloadExcel } from '@/utils/download'
import { downloadTemplate, exportExcel } from '@/api/easyexcel/excel'

export default {
  name: 'NosmoneyreportList',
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
          title: '托运单号',
          width: 190,
          dataIndex: 'assignId'
        },
        {
          title: '原始单号',
          width: 120,
          dataIndex: 'waybillNo'
        },
        {
          title: '牌照类型',
          width: 100,
          dataIndex: 'colorName'
        },
        {
          title: '车牌号码',
          width: 100,
          dataIndex: 'carNo'
        },
        {
          title: '结算单号',
          width: 120,
          dataIndex: 'balmId'
        },
        {
          title: '金额',
          width: 100,
          align: 'right',
          dataIndex: 'contractAmt'
        },
        {
          title: '所属公司',
          width: 120,
          dataIndex: 'corpName',
        },
        {
          title: '制单时间',
          width: 160,
          dataIndex: 'createTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 60,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
       }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)

        return listnosMoneyreportPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listnosMoneyreportPage catch ', err)
          })
      },

      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: { show: true, clear: () => { this.selectedRowKeys = [] } },
        rowSelection: {
          type: this.type,
          selectedRowKeys: this.selectedRowKeys,
          onChange: this.onSelectChange
        }
      },
      fileApi: process.env.VUE_APP_BASE_API + '/easyexcel/importExcel?serviceName=nosMoneyreportExcelService'
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    handleExport () {
      const params = {
        fileName: '资金上报',
        serviceName: 'nosMoneyreportExcelService'
      }
      this.downloading = true
      exportExcel(this.queryParam, params).then(res => {
        downloadExcel(res)
      }).catch(err => {
        console.log('exportExcel catch ', err)
      }).finally(() => {
        this.downloading = false
      })
    },
    recordExport () {

    },
    handleUpload () {
      let _this=this
      if (this.selectedRowKeys.length <= 0) {
          this.$message.warning('请选择记录！');
          return;
      }
      uploadMoneyreport(this.selectedRowKeys)
        .then(res => {
          let reult=res.data
          if(reult){
            this.$message.success('上传成功!');
            _this.$refs.table.refresh(true)
          }
        }).catch(err => {
           console.log('uploadMoneyreport catch ', err)
      })
    },
    moneyTag(){
      this.$router.push({ path: '/supervision/yesmoneyreport/list' })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
