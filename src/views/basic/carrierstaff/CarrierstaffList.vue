<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <carrier-select-form
                label="专线公司"
                :formItemProps="{
                    labelCol,
                    wrapperCol
                }"
                requiredMessages="请输入专线公司"
                required
              />
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="真实姓名">
                <a-input v-model="queryParam.staffName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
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
        rowKey="staffId"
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
                <a-popconfirm @confirm="handleResetPassword(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认重置 {{record.staffName}} 密码吗?</p>
                    </template>
                    <a href="#">重置密码</a>
                 </a-popconfirm>
              </a-menu-item>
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

    <CarrierstaffAdd ref="carrierstaffAdd" @handleOk="$refs.table.refresh(true)"/>
    <CarrierstaffEdit ref="carrierstaffEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listCarrierstaffPage, deleteCarrierstaffById } from '@/api/basic/carrierstaff'
import CarrierSelectForm from "@/views/components/carrier/CarrierSelectForm"
import { resetPassword, unLocked } from '@/api/login'
import CarrierstaffAdd from "./CarrierstaffAdd";
import CarrierstaffEdit from "./CarrierstaffEdit";

export default {
  name: 'CarrierstaffList',
  components: {
    CarrierstaffEdit,
    CarrierstaffAdd,
    CarrierSelectForm,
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
          fixed: 'left',
          dataIndex: 'carrierName'
        },
        {
          title: '登录账号',
          width: 150,
          dataIndex: 'loginName'
        },
        {
          title: '真实姓名',
          width: 150,
          dataIndex: 'staffName'
        },
        {
          title: '联系电话',
          width: 200,
          dataIndex: 'mobile'
        },
        {
          title: '职务',
          width: 100,
          dataIndex: 'jobName'
        },
        {
          title: '锁定',
          dataIndex: 'locked',
          width: 80,
          align: 'center',
          customRender: (text) => {
            if (text.type === '1') {
              return <a-tag color="red">{text.descr}</a-tag>
            }
            return <a-tag color="blue">{text.descr}</a-tag>
          }
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          width: 170,
          dataIndex: 'createTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 150,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        return listCarrierstaffPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listCarrierstaffPage catch ', err)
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
      this.$refs.carrierstaffAdd.open()
    },
    handleEdit (record) {
      this.$refs.carrierstaffEdit.open(record.staffId)
    },
    handleDelete (record) {
      deleteCarrierstaffById(record.staffId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteCarrierstaffById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    handleExport () {

    },
    handleResetPassword (record) {
      resetPassword(record.loginName).then(res => {
        this.$notification.success({
          message: '成功',
          description: `密码重置成功`
        })
      }).catch(err => {
        console.log('resetPassword catch ', err)
      })
    },
  }
}
</script>
