<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="货源编号">
                <a-input v-model="queryParam.goodsSourceId" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="发布日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="$refs.table.refresh(true)" style="margin-right: 8px">查询</a-button>
                <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
                 <a-button style="margin-left: 8px" @click="() =>{
                   this.$router.go(-1)
                 }">返回</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
         <a-button style="margin-left: 8px" @click="kickBasket">踢出篮子</a-button>

        <a-button type="primary" @click="createBiaoOrder">生成标的订单</a-button>
      </div>

      <s-table
        ref="table"
        size="default"
        rowKey="goodsSourceId"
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
          <!--<template>
            <a @click="handleEdit(record)">审核</a>
          </template>-->
        </span>
      </s-table>
    </a-card>
    <a-modal title="标的时间信息" :visible="visible" @cancel="visible=false" @ok="handleOk">
      <a-row>
        <a-col :span="24">
          <a-form-item label="承运开始时间" :labelCol="{span: 5}" :wrapperCol="{span: 19}">
            <a-date-picker
              style="width: 100%"
              format='YYYY-MM-DD'
              placeholder="请选择承运开始时间"
              v-model="fromDate"
            />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row>
        <a-col :span="24">
          <a-form-item label="承运结束时间" :labelCol="{span: 5}" :wrapperCol="{span: 19}">
            <a-date-picker
              style="width: 100%"
              format='YYYY-MM-DD'
              placeholder="请选择承运结束时间"
              v-model="toDate"
            />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row>
        <a-col :span="24">
          <a-form-item label="竞标截止时间" :labelCol="{span: 5}" :wrapperCol="{span: 19}">
            <a-date-picker
              style="width: 100%"
              format='YYYY-MM-DD HH:mm'
              :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
              placeholder="请选择竞标截止时间"
              v-model="stopDate"

            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-modal>

  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listHostGoodsSourceyespakagePage,batchBiaoRedPackage,saveShipZhaobiao} from '@/api/source/graborder'

export default {
  name: 'CreatBiaoBidOrderList',
  components: {
    STable
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      downloading: false,
      visible:false,
      fromDate:'',
      toDate:'',
      stopDate:'',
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
          title: '货源编号',
          width: 200,
          fixed: 'left',
          tooltip: true,
          dataIndex: 'goodsSourceId'
        },
        {
          title: '客户名称',
          width: 200,
          tooltip: true,
          dataIndex: 'custName'
        },
        {
          title: '机构名称',
          width: 200,
          tooltip: true,
          dataIndex: 'corpName'
        },
        {
          title: '起发省',
          width: 100,
          dataIndex: 'fromProvinceName'
        },
        {
          title: '起发市',
          width: 100,
          dataIndex: 'fromCityName'
        },
        {
          title: '起发区',
          width: 100,
          dataIndex: 'fromAreaName'
        },
        {
          title: '目的省',
          width: 100,
          dataIndex: 'toProvinceName'
        },
        {
          title: '目的市',
          width: 100,
          dataIndex: 'toCityName'
        },
        {
          title: '目的区',
          width: 100,
          dataIndex: 'toAreaName'
        },
        {
          title: '货物名称',
          width: 150,
          tooltip: true,
          dataIndex: 'goodsName'
        },
        {
          title: '要求装车时间',
          width: 150,
          tooltip: true,
          dataIndex: 'loadDate'
        },
        {
          title: '货物包装',
          width: 100,
          tooltip: true,
          dataIndex: 'packageName'
        },
        {
          title: '需求车型',
          width: 100,
          tooltip: true,
          dataIndex: 'typeName'
        },
        {
          title: '需求车长',
          width: 200,
          tooltip: true,
          dataIndex: 'lengthName'
        },
        {
          title: '装货方式',
          width: 150,
          tooltip: true,
          dataIndex: 'loadStyleName'
        },
        {
          title: '结算方式',
          width: 150,
          tooltip: true,
          dataIndex: 'payStyleName'
        },
        {
          title: '重量(吨)',
          width: 100,
          tooltip: true,
          dataIndex: 'weight'
        },
        {
          title: '体积(方)',
          width: 100,
          tooltip: true,
          dataIndex: 'volume'
        },
        {
          title: '数量',
          width: 100,
          tooltip: true,
          dataIndex: 'qty'
        },
        {
          title: '代收货款',
          width: 100,
          tooltip: true,
          dataIndex: 'helpAmt'
        },
        {
          title: '创建时间',
          width: 170,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '抢单方式',
          width: 100,
          align: 'center',
          dataIndex: 'getorder',
          fixed: 'right',
          customRender: (text) => {
            switch (text) {
              case "1":
                return <span style="font-weight:500;font-size:14px;color:#4AAFFC;">竞价</span>
              case '2':
                return <span style="font-weight:500;font-size:14px;color:#4AAFFC;">抢单</span>

              default:
                return text
            }
          }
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
        return listHostGoodsSourceyespakagePage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listHostGoodsSourceyespakagePage catch ', err)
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
    kickBasket(){
      let _this=this
      if (this.selectedRowKeys.length <= 0) {
        this.$message.warning('请选择一条记录！');
        return;
      }
      batchBiaoRedPackage(this.selectedRowKeys)
        .then(res => {
          let reult=res.data
          if(reult){
            this.$message.success('踢出篮子成功!');
            _this.$refs.table.refresh(true)
          }
        }).catch(err => {

        // console.log('batchLinePassSource catch ', err)
      })
    },
    handleOk(){
      let _this=this
      if(_this.fromDate==null||_this.fromDate.length<1){
        this.$message.warning('请选择承运开始时间！');
        return;
      }
      if(_this.toDate==null||_this.toDate.length<1){
        this.$message.warning('请选择承运结束时间！');
        return;
      }
      if(_this.stopDate==null||_this.stopDate.length<1){
        this.$message.warning('请选择截止时间！');
        return;
      }
      if (this.selectedRows.length <= 0) {
        this.$message.warning('请选择一条记录！');
        return;
      }

      let params={"fromDate":_this.fromDate.format('YYYY-MM-DD HH:mm'),"toDate":_this.toDate.format('YYYY-MM-DD HH:mm'),"stopDate":_this.stopDate.format('YYYY-MM-DD HH:mm'),"shipGoodsSource":this.selectedRows}

      saveShipZhaobiao(params)
        .then(res => {
          let reult=res.data
          if(reult){
            _this.visible=false
            _this.$refs.table.refresh(true)
          }
        }).catch(err => {

        // console.log('batchLinePassSource catch ', err)
      })
    },
    createBiaoOrder(){
    this.visible=true
    },
    handleExport () {

    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
