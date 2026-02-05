<template>
  <a-modal
    title="用户选择"
    style="top: 50px;"
    :width="800"
    v-model="visible"
    :bodyStyle="{paddingBottom: '4px'}"
    @ok="handleOk">
    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item label="用户名称">
              <a-input v-model="queryParam.userName" tyle="width: 100%" />
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item label="登录名">
              <a-input v-model="queryParam.loginName" style="width: 100%" />
            </a-form-item>
          </a-col>
          <a-col :md="!advanced && 8 || 8" :sm="24">
          <span class="table-page-search-submitButtons" :style="{ float: 'right', overflow: 'hidden' }">
            <a-button type="primary" htmlType="submit" @click="onSearch">查询</a-button>
            <a-button style="margin-left: 8px" @click="clearQueryParam">重置</a-button>
          </span>
          </a-col>
        </a-row>
      </a-form>
    </div>
    <a-row :gutter="8">
      <a-col :span="19">
        <s-table
          class="pro-table ellipsis nowrap fixed"
          ref="table"
          size="small"
          :rowKey="rowKey"
          bordered
          :columns="columns"
          :data="loadData"
          :alert="options.alert"
          :rowSelection="options.rowSelection"
          :forceHideAlert="true"
          @dblclick="handleDblclickRow"
        >
          <span slot="serial" slot-scope="text, record, index">
            {{ index + 1 }}
          </span>
        </s-table>
      </a-col>
      <a-col :span="5" style="border-left: 1px solid #efefef;">
        <div style="padding: 16px;background-color: #fafafa;margin-bottom: 10px;">
          已选用户
        </div>
        <div style="padding-left: 5px;height: 330px;overflow-y: auto;">
          <p :key="user.userId" v-for="user in selectedRows">
            <a-tag
              :title="getUserTitle(user)"
              :closable="true"
              @close="removeUser(user)"
              style="line-height: unset;height: auto;padding: 5px 5px 5px 10px;"
            >{{getUserTitle(user)}}</a-tag>
          </p>
        </div>
      </a-col>
    </a-row>
  </a-modal>
</template>

<script>
import { STable } from '@/components'
import { listUserPage } from '@/api/iam/user'

export default {
  name: 'UserSelectList',
  props: {
    type: {
      type: [String],
      default: 'radio'
    },
    allowEmpty: {
      type: Boolean,
      default: false
    },
    rowKey: {
      type: String,
      default: 'userId'
    }
  },
  components: {
    STable
  },
  data () {
    return {
      visible: false,
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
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
        },
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return listUserPage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listUserPage catch ', err)
          })
      },

      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: { show: false, clear: () => { this.selectedRowKeys = [] } },
        rowSelection: {
          type: this.type,
          selectedRowKeys: this.selectedRowKeys,
          selectedRows: this.selectedRows,
          onChange: this.onSelectChange
        }
      }
    }
  },
  created () {

  },
  methods: {
    handleOk () {
      if (this.selectedRowKeys.length !== 0) {
        this.close()
        this.$emit('change', this.selectedRows, this.selectedRowKeys)
      } else if (this.allowEmpty) {
        this.close()
        this.$emit('change', [], [])
      }
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    open () {
      this.visible = true
    },
    close () {
      this.visible = false
    },
    onSearch () {
      this.$refs.table.refresh(true)
    },
    clearQueryParam () {
      this.queryParam = {}
      this.$refs.table.refresh(true)
    },
    updateSelect (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys;
      this.selectedRows = selectedRows;
      this.$nextTick(() => {
        if (this.$refs.table && this.$refs.table.updateSelect) {
          this.$refs.table.updateSelect(selectedRowKeys, selectedRows)
        }
      })
    },
    handleDblclickRow (selectType) {
      selectType === 'radio' && this.handleOk()
    },
    getUserLabel (user) {
      let label = this.getUserTitle(user)
      if (label.length > 13) {
        return `${label.slice(0, 13)}...`
      } else {
        return label
      }
    },
    getUserTitle (user) {
      let label = ''
      if (user.userName && user.loginName) {
        label = `${user.userName}(${user.loginName})`
      } else if (user.userName) {
        label = user.userName
      }
      return label
    },
    removeUser(user) {
      let selectedRowKeys = this.selectedRowKeys.filter(userId => user.userId !== userId),
        selectedRows = this.selectedRows.filter(({userId}) => user.userId !== userId);

      this.selectedRowKeys = selectedRowKeys;
      this.selectedRows = selectedRows;
      this.$refs.table && this.$refs.table.updateSelect(selectedRowKeys, selectedRows);
    }
  }
}
</script>
