<template>
  <div>
    <a-card class="card" :bordered="false">
    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="6" :sm="20">
            <a-form-item label="所属部门">
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="treeData"
                treeNodeLabelProp="title"
                v-decorator="['organId']"
              >
              </a-tree-select>
            </a-form-item>
          </a-col>
          <a-col :md="6" :sm="20">
            <a-form-item label="在职岗位">
              <a-select v-decorator="['stationId']" placeholder="">
                <a-select-option v-for="pack in stations" :key="pack.stationId">{{pack.stationName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :md="6" :sm="20">
            <a-form-item label="登录账号">
              <a-input v-model="queryParam.loginName" placeholder=""/>
            </a-form-item>
          </a-col>

          <template v-if="advanced">
            <a-col :md="6" :sm="20">
              <a-form-item label="真实姓名">
                <a-input v-model="queryParam.userName" style="width: 100%"/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="状态">
                <a-select v-model="queryParam.status" placeholder="请选择">
                  <a-select-option value="0">禁用</a-select-option>
                  <a-select-option value="1">启用</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </template>

          <a-col :md="!advanced && 6 || 20" :sm="20">
            <span class="table-page-search-submitButtons" :style="advanced && { float: 'right', overflow: 'hidden' } || {} ">
              <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
              <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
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
      <a-button type="primary" icon="plus" @click="handleAdd()">新建</a-button>
    </div>

    <s-table
      ref="table"
      size="small"
      rowKey="userId"
      bordered
      :columns="columns"
      :data="loadData"
      class="pro-table ellipsis nowrap fixed"
    >
      <span slot="serial" slot-scope="text, record, index">
        {{ index + 1 }}
      </span>
      <span slot="avatar" slot-scope="text, record, index">
        <a-avatar slot="avatar" size="large" shape="square" :src="$filters.defaultAvatar(text)"/>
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
              <a-menu-item v-if="record.userId !== SUPER_USER_ID && record.status === activityEnum.enable.type">
                <a-popconfirm @confirm="handleDisable(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认禁用 {{record.userName}} 吗?</p>
                    </template>
                    <a href="#">禁用</a>
                 </a-popconfirm>
              </a-menu-item>
              <a-menu-item v-if="record.userId !== SUPER_USER_ID && record.status === activityEnum.disable.type">
                <a-popconfirm @confirm="handleEnable(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认启用 {{record.userName}} 吗?</p>
                    </template>
                    <a href="#">启用</a>
                 </a-popconfirm>
              </a-menu-item>
              <a-menu-item v-if="record.locked === yesOrNoEnum.yes.type">
                <a-popconfirm @confirm="handleUnLocked(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认解锁 {{record.userName}} 吗?</p>
                    </template>
                    <a href="#">解锁</a>
                 </a-popconfirm>
              </a-menu-item>
              <a-menu-item>
                <a-popconfirm @confirm="(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认重置 {{record.userName}} 密码吗?</p>
                    </template>
                    <a href="#">重置密码</a>
                 </a-popconfirm>
              </a-menu-item>
              <a-menu-item v-if="record.userId !== SUPER_USER_ID">
                <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认删除 {{record.userName}} 吗?</p>
                    </template>
                    <a href="#">删除</a>
                 </a-popconfirm>
              </a-menu-item>
            </a-menu>
        </a-dropdown>
      </span>
    </s-table>
    </a-card>

    <UserAdd ref="userAdd" @handleOk="$refs.table.refresh(true)"/>
    <UserEdit ref="userEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import moment from 'moment'
import store from '@/store'
import { STable } from '@/components'
import { listUserPage, disableUser, enableUser, deleteUserById } from '@/api/iam/user'
import { listOrganTreeSelect } from '@/api/iam/organ'
import { listStationAll } from '@/api/basic/station'
import { resetPassword, unLocked } from '@/api/login'
import { mapGetters } from 'vuex';
import UserAdd from "./UserAdd";
import UserEdit from "./UserEdit";

export default {
  name: 'UserList',
  components: {
    UserEdit,
    UserAdd,
    STable
  },
  computed: {
    ...mapGetters(['SUPER_USER_ID', 'activityEnum', 'yesOrNoEnum'])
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
          title: '所属部门',
          dataIndex: 'organName',
          width: 120,
          fixed: 'left',
          tooltip: true
        },
        {
          title: '在职岗位',
          dataIndex: 'stationName',
          width: 120,
          fixed: 'left',
          tooltip: true
        },
        {
          title: '真实姓名',
          dataIndex: 'userName',
          tooltip: true,
          width: 120
        },
        {
          title: '登录账号',
          dataIndex: 'loginName',
          tooltip: true,
          width: 130
        },
        {
          title: '头像',
          dataIndex: 'avatar',
          scopedSlots: { customRender: 'avatar' },
          tooltip: true,
          width: 80
        },
        {
          title: '锁定',
          dataIndex: 'locked',
          width: 80,
          align: 'center',
          customRender: (text) => {
            if (text === '1') {
              return <a-tag color="red">是</a-tag>
            }
            return <a-tag color="blue">否</a-tag>
          }
        },
        {
          title: '状态',
          dataIndex: 'status',
          width: 90,
          align: 'center',
          customRender: (text) => {
            if (text.type === '0') {
              return <a-tag color="red">禁用</a-tag>
            }
            return <a-tag color="blue">启用</a-tag>
          }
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
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam',{path: this.$route.path, queryParam: this.queryParam})
        const params = Object.assign(parameter, this.queryParam)
        return listUserPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listUserPage catch ', err)
          })
      },

      treeData: [],
      stations: [],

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
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path);
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadBasicData()
    })
  },
  methods: {
    handleAdd () {
      this.$refs.userAdd.open()
    },
    handleEdit (record) {
      this.$refs.userEdit.open(record.userId)
    },
    handleDisable (record) {
      disableUser({ userId: record.userId }).then(res => {
        this.$notification.success({
          message: '成功',
          description: `用户禁用成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('disableUser catch ', err)
      })
    },
    handleEnable (record) {
      enableUser({ userId: record.userId }).then(res => {
        this.$notification.success({
          message: '成功',
          description: `用户启用成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('enableUser catch ', err)
      })
    },
    handleDelete (record) {
      deleteUserById({ userId: record.userId }).then(res => {
        this.$notification.success({
          message: '成功',
          description: `用户删除成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteUserById catch ', err)
      })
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
    handleUnLocked (record) {
      unLocked(record.loginName).then(res => {
        this.$notification.success({
          message: '成功',
          description: `账号解锁成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('unLocked catch ', err)
      })
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    resetSearchForm () {
      this.queryParam = {
        date: moment(new Date())
      }
    },
    loadBasicData () {
      listStationAll().then(res => {
        this.stations = res.data
      }).catch(err => {
        console.log('listStationAll catch ', err)
      })
      listOrganTreeSelect().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listOrganTreeSelect catch ', err)
      })
    }
  }
}
</script>
