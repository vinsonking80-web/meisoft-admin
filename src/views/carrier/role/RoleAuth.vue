<template>
  <div>
    <a-modal
      title="角色授权"
      style="top: 50px;"
      :width="900"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-tabs defaultActiveKey="1" :size="size" @change="tabCallback">
        <a-tab-pane tab="分配功能权限" key="1">
          <a-row :gutter="8">
            <a-col :span="24">
              <a-tree
                v-if="funcPermTreeData.length"
                autoExpandParent
                checkable
                showLine
                v-model="checkedKeys"
                :treeData="funcPermTreeData"
                @check="onFuncPermCheck"
              />
            </a-col>
          </a-row>
        </a-tab-pane>
        <a-tab-pane tab="分配数据权限" key="2" forceRender>
          <a-row :gutter="8">
            <a-col :span="4">
              <a-tree
                v-if="menuTreeData.length"
                autoExpandParent
                showLine
                :treeData="menuTreeData"
                @select='onMenuSelect'
              />
            </a-col>
            <a-col :span="20">
              <!-- <span>页面功能配置</span> -->
              <s-table
                ref="dataPermTable"
                rowKey="dataPermValueId"
                :columns="dataPermColumns"
                :data="dataPermData"
                bordered
                :alert="dataPermOptions.alert"
                :pagination='false'
                :rowSelection="dataPermOptions.rowSelection">
                <template slot="title" >
                  数据权限配置
                </template>
              </s-table>
            </a-col>
          </a-row>
        </a-tab-pane>
        <a-tab-pane tab="分配用户" key="3">
          <div class="table-operator">
            <a-button type="primary" icon="plus" @click="openUserSelectList">添加</a-button>
            <a-dropdown v-if="selectedUserList.length > 0">
              <a-menu slot="overlay">
                <a-menu-item key="1">
                  <a-popconfirm @confirm="deleteUserList" title="是否移除所选用户" okText="是" cancelText="否">
                    <div><a-icon type="delete"/> 移除</div>
                  </a-popconfirm>
                </a-menu-item>
              </a-menu>
              <a-button style="margin-left: 8px">
                批量操作 <a-icon type="down" />
              </a-button>
            </a-dropdown>
          </div>
          <s-table
            ref="userTable"
            bordered
            size="small"
            rowKey="userId"
            :columns="userColumns"
            :data="userData"
            :alert="userOptions.alert"
            :rowSelection="userOptions.rowSelection"
          />
          <user-select-list ref="userSelectList" type="checkbox" @change="handleAddUser"/>
        </a-tab-pane>
      </a-tabs>
    </a-modal>
  </div>
</template>

<script>
import { listMenuTree, listFuncPermsTree } from '@/api/carrier/menu'
import { listMenuDataPermValues } from '@/api/carrier/dataperm'
import { saveRoleAuth, getRoleCheckPerms, updateRole, deleteRoleUser, saveRoleUser } from '@/api/carrier/role'
import { listUserPage } from '@/api/iam/user'
import { STable } from '@/components'
import UserSelectList from '@/views/components/user/UserSelectList'

export default {
  name: 'RoleAuth',
  components: {
    STable,
    UserSelectList
  },
  data () {
    return {
      size: 'default',
      roleName: '',
      roleId: '',
      checkedKeys: [],
      halfCheckedKeys: [],
      funcPermTreeData: [],
      menuTreeData: [],
      loading: false,
      localVisible: false,
      dataPermColumns:[
        {
          title: '权限名称',
          dataIndex: 'dataPermName'
        },
        {
          title: '权限值名称',
          dataIndex: 'name'
        },
        {
          title: '条件表达式',
          dataIndex: 'conditionExpression'
        }
      ],
      dataPermId: {},
      dataPermData: parameter => {
        return listMenuDataPermValues(this.dataPermId).then(res => {
          return res.data
        }).catch(err => {
          console.log('listMenuDataPermValues catch ', err)
        })
      },
      selectedDataPermKeys: [],
      dataPermOptions: {
        alert: { show: false, clear: () => { this.selectedDataPermKeys = [] } },
        rowSelection: {
          selectedRowKeys: this.selectedDataPermKeys,
          onChange: this.onDataPermChange,
          type: 'checkbox'
        }
      },
      userOptions: {
        alert: { show: false, clear: () => { this.selectedUserList = [] } },
        rowSelection: {
          selectedRowKeys: this.selectedUserList,
          onChange: this.onUserChange,
          type: 'checkbox'
        }
      },
      userData: parameter => {
        return listUserPage(Object.assign({}, parameter, this.queryUserParam, { roleId: this.roleId })).then(res => {
          return res.data
        }).catch(err => {
          console.log('listUserPage catch ', err)
        })
      },
      userColumns: [
        {
          title: '所属机构',
          dataIndex: 'organName'
        },
        {
          title: '用户名称',
          dataIndex: 'userName',
          width: 140
        },
        {
          title: '登录名',
          dataIndex: 'loginName',
          width: 140
        }
      ],
      selectedUserList: [],
      queryUserParam: {}
    }
  },
  methods: {
    onMenuSelect(selectedKeys, itemInfo){
      this.dataPermId = selectedKeys[0]
      this.$refs.dataPermTable.refresh(true)
    },
    onDataPermChange (selectedKeys, selectedRows) {
      this.selectedDataPermKeys = selectedKeys
    },
    tabCallback (key) {

    },
    onFuncPermCheck(checkedKeys, info) {
      this.halfCheckedKeys = info.halfCheckedKeys
      this.checkedKeys = checkedKeys
    },
    initMenuTree() {
      listFuncPermsTree().then(res => {
        this.funcPermTreeData = res.data
        this.getRoleCheckPerms()
      }).catch(err => {
        console.log('listFuncPermsTree catch ', err)
      })

      listMenuTree().then(res => {
        this.menuTreeData = res.data
      }).catch(err => {
        console.log('listMenuTree catch ', err)
      })
    },
    getRoleCheckPerms () {
      getRoleCheckPerms(this.roleId).then(res => {
        //菜单的选中和半选中状态
        this.checkedKeys = res.data.funcPermIds
        this.halfCheckedKeys = res.data.halfFuncPermIds
        //选中的数据权限
        this.selectedDataPermKeys = res.data.dataPermValueIds
        this.$refs.dataPermTable.updateSelect(res.data.dataPermValueIds, [])
      }).catch(err => {
        console.log('getRoleCheckPerms catch ', err)
      })
    },
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.roleId = id
      this.initMenuTree()
    },
    handleOk () {
      const jsonStr = {
        roleId: this.roleId,
        funcPermIds: this.checkedKeys,//最终选中的功能权限ID集合
        halfFuncPermIds: this.halfCheckedKeys,//最终半选中的功能权限ID集合
        dataPermValueIds: this.selectedDataPermKeys//最终选中的数据权限ID集合
      }
      this.loading = true
      saveRoleAuth(jsonStr).then(res => {
        this.$notification.success({
          message: '成功',
          description: `角色授权成功`
        })
        this.close()
      }).catch(err => {
        console.log('saveRoleAuth catch ', err)
      }).finally(() => {
        this.loading = false
      })
    },
    // 处理用户添加
    handleAddUser (selectedUserList, selectedUserIds) {
      if (Array.isArray(selectedUserIds) && selectedUserIds.length) {
        saveRoleUser({ roleId: this.roleId, userIds: selectedUserIds }).then(res => {
          this.$notification.success({
            message: '成功',
            description: `添加用户成功`
          })
          this.onSearch()
        })
      }
    },
    // 打开用户选择器
    openUserSelectList () {
      this.$refs.userSelectList.open()
      this.$refs.userSelectList.updateSelect([], []);
    },
    // 用户发生改变
    onUserChange (selectedKeys, selectedRows) {
      this.selectedUserList = selectedKeys
    },
    // 删除用户列表
    deleteUserList () {
      const selectedUserIds = this.selectedUserList
      if (Array.isArray(selectedUserIds) && selectedUserIds.length) {
        deleteRoleUser({ roleId: this.roleId, userIds: selectedUserIds }).then(res => {
          this.$notification.success({
            message: '成功',
            description: `移除用户成功`
          })
          this.onSearch()
          this.selectedUserList = []
          this.$refs.userTable.updateSelect([], [])
        })
      }
    },
    onSearch () {
      this.$refs.userTable.refresh(true)
    },
    clearQueryParam () {
      this.queryUserParam = {}
      this.$refs.userTable.refresh(true)
    }
  }
}
</script>