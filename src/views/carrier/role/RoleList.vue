<template>
  <div>
    <a-card class="card" :bordered="false">
    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item label="角色编码">
              <a-input v-model="queryParam.roleCode" placeholder=""/>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item label="角色名称">
              <a-input v-model="queryParam.roleName" style="width: 100%"/>
            </a-form-item>
          </a-col>

          <a-col :md="8 || 24" :sm="24">
            <span class="table-page-search-submitButtons" :style="{ float: 'right', overflow: 'hidden' } || {} ">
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
      <!--<a-button type="dashed" @click="tableOption">{{ optionAlertShow && '关闭' || '开启' }} alert</a-button>-->
      <a-dropdown v-if="selectedRowKeys.length > 0">
        <a-menu slot="overlay">
          <a-menu-item key="1"><a-icon type="delete" />删除</a-menu-item>
          <!-- lock | unlock -->
          <a-menu-item key="2"><a-icon type="lock" />锁定</a-menu-item>
        </a-menu>
        <a-button style="margin-left: 8px">
          批量操作 <a-icon type="down" />
        </a-button>
      </a-dropdown>
    </div>

    <s-table
      ref="table"
      size="small"
      rowKey="roleId"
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
      <span slot="avatar" slot-scope="text, record, index">
        <a-avatar slot="avatar" size="large" shape="square" :src="text"/>
      </span>
      <span slot="action" slot-scope="text, record">
        <template>
          <a @click="handleAuth(record)">授权</a>
          <a-divider type="vertical" />
        </template>
        <a-dropdown>
          <a class="ant-dropdown-link">
            更多 <a-icon type="down" />
          </a>
          <a-menu slot="overlay">
            <a-menu-item>
              <a @click="handleEdit(record)">编辑</a>
            </a-menu-item>
            <a-menu-item v-if="record.roleCode !== '0000' && record.roleCode != '0001' && record.roleCode != '0002'">
               <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                  <template slot="title">
                    <p>确认删除 {{record.roleName}} 吗?</p>
                  </template>
                  <a href="#">删除</a>
               </a-popconfirm>
            </a-menu-item>
          </a-menu>
        </a-dropdown>
      </span>
    </s-table>
    </a-card>

    <RoleAdd ref="roleAdd" @handleOk="$refs.table.refresh(true)"/>
    <RoleEdit ref="roleEdit" @handleOk="$refs.table.refresh(true)"/>
    <RoleAuth ref="roleAuth" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import moment from 'moment'
import store from '@/store'
import { STable } from '@/components'
import { listRolePage, deleteRoleById } from '@/api/carrier/role'
import RoleAdd from "./RoleAdd";
import RoleEdit from "./RoleEdit";
import RoleAuth from "./RoleAuth";

export default {
  name: 'RoleList',
  components: {
    RoleEdit,
    RoleAdd,
    RoleAuth,
    STable
  },
  data () {
    return {
      mdl: {},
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
          title: '角色编码',
          dataIndex: 'roleCode',
          tooltip: true
        },
        {
          title: '角色名称',
          dataIndex: 'roleName',
          tooltip: true
        },
        {
          title: '描述',
          dataIndex: 'descr',
          tooltip: true
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          tooltip: true,
          width: 160
        },
        {
          title: '更新时间',
          dataIndex: 'lastUpdateTime',
          tooltip: true,
          width: 160
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 120,
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam',{path: this.$route.path, queryParam: this.queryParam})
        const params = Object.assign(parameter, this.queryParam)
        return listRolePage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listRolePage catch ', err)
          })
      },
      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: { show: true, clear: () => { this.selectedRowKeys = [] } },
        rowSelection: {
          selectedRowKeys: this.selectedRowKeys,
          onChange: this.onSelectChange
        }
      },
      optionAlertShow: false
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path);
    }
  },
  methods: {
    tableOption () {

    },
    handleAdd () {
      this.$refs.roleAdd.open()
    },
    handleEdit (record) {
      this.$refs.roleEdit.open(record.roleId)
    },
    handleAuth (record) {
      this.$refs.roleAuth.open(record.roleId)
    },
    handleOk (record) {
      deleteRoleById(record.roleId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteRoleById catch ', err)
      })
    },
    handleDelete (record) {
      deleteRoleById(record.roleId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteRoleById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    resetSearchForm () {
      this.queryParam = {
        date: moment(new Date())
      }
    }
  }
}
</script>
