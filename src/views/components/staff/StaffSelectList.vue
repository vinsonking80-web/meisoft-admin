<template>
  <a-card :bordered="false">
    <a-modal
      title="企业选择"
      style="top: 50px;"
      :width="800"
      v-model="visible"
      @ok="handleOk">

      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
            <a-form-item label="企业名称">
              <a-input v-model="queryParam.corpName" placeholder=""/>
            </a-form-item>
          </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="员工姓名">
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
      </s-table>

    </a-modal>
  </a-card>
</template>

<script>
import { STable } from '@/components'
import { listStaffPage } from '@/api/basic/staffinfo'

export default {
  name: 'StaffSelectList',
  props: {
    type: {
      type: [String],
      default: 'radio'
    },
    parentSelectedRows: {
      type: Array,
      default: () => []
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
          title: '企业名称',
          dataIndex: 'corpName',
          width: 200,
        },
        {
          title: '员工姓名',
          dataIndex: 'staffName',
          width: 100,
        },
        {
          title: '电话',
          width: 100,
          dataIndex: 'mobile'
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          width: 150,
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return listStaffPage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listStaffPage catch ', err)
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
      }
    }
  },
  created () {

  },
  methods: {
    handleOk () {
      if (this.selectedRowKeys.length !== 0) {
        this.close()
        this.$emit('change', this.selectedRows)
      }
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    open() {
      this.visible = true
    },
    close() {
      this.visible = false
    }
  }
}
</script>
