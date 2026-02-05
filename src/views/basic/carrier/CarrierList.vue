<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <park-select-form
                label="物流园区"
                :formItemProps="{
                    labelCol,
                    wrapperCol
                }"
                requiredMessages="请输入物流园区"
                required
              />
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="企业名称">
                <a-input v-model="queryParam.carrierName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="所属城市">
                <a-input v-model="queryParam.cityName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="7" :sm="20">
              <a-form-item label="日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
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
        rowKey="carrierId"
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
          <template v-if="record.checkStatus.type !== checkStatusEnum.check.type">
            <a @click="handleEdit(record)">编辑</a>
            <a-divider type="vertical" />
          </template>
          <a-dropdown>
            <a class="ant-dropdown-link">
              更多 <a-icon type="down" />
            </a>
            <a-menu slot="overlay">
              <a-menu-item v-if="record.checkStatus.type !== checkStatusEnum.check.type">
                <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认删除 {{record.name}} 吗?</p>
                    </template>
                    <a href="#">删除</a>
                 </a-popconfirm>
              </a-menu-item>
              <a-menu-item>
                <a @click="handleDetail(record)">查看</a>
              </a-menu-item>
            </a-menu>
          </a-dropdown>
        </span>
      </s-table>
    </a-card>

    <CarrierAdd ref="carrierAdd" @handleOk="$refs.table.refresh(true)"/>
    <CarrierEdit ref="carrierEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listCarrierPage, deleteCarrierById } from '@/api/basic/carrier'
import ParkSelectForm from "@/views/components/park/ParkSelectForm"
import {mapGetters} from 'vuex'
import CarrierAdd from "./CarrierAdd";
import CarrierEdit from "./CarrierEdit";

export default {
  name: 'CarrierList',
  components: {
    CarrierAdd,
    CarrierEdit,
    ParkSelectForm,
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
          title: '物流园区',
          fixed: 'left',
          width: 100,
          dataIndex: 'parkName'
        },
        {
          title: '企业名称',
          fixed: 'left',
          width: 200,
          dataIndex: 'carrierName',
          tooltip: true
        },
        {
          title: '直达线路',
          width: 100,
          dataIndex: 'directLine'
        },
        {
          title: '所属城市',
          width: 100,
          dataIndex: 'cityName'
        },
        {
          title: '联系人',
          width: 100,
          dataIndex: 'rexman'
        },
        {
          title: '电话',
          width: 100,
          dataIndex: 'mobile'
        },
        {
          title: '地址',
          width: 300,
          dataIndex: 'address',
          tooltip: true
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          width: 160,
          dataIndex: 'createTime'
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
        return listCarrierPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listCarrierPage catch ', err)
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
      this.$refs.carrierAdd.open()
    },
    handleEdit (record) {
      this.$refs.carrierEdit.open(record.carrierId)
    },
    handleDelete (record) {
      deleteCarrierById(record.carrierId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteCarrierById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
