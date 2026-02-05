<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="标题">
                <a-input placeholder="请输入" v-model="queryParam.title" />
              </a-form-item>
            </a-col>
            <a-col :md="7" :sm="20">
              <a-form-item label="申请日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <a-col :md="5" :sm="20">
                <a-form-item label="审批状态">
                  <a-select allowClear style="width: 100%" placeholder="请选择" v-model="queryParam.status">
                    <a-select-option :key="i.value" v-for="i in bpmCheckOpts">{{i.name}}</a-select-option>
                  </a-select>
                </a-form-item>
            </a-col>

            <a-col :md="!advanced && 5 || 20" :sm="20">
              <span class="table-page-search-submitButtons" style="float: right; overflow: hidden;">
                <a-button type="primary" @click="onSearch">查询</a-button>
                <a-button style="margin-left: 8px" @click="clearQueryParam">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button type="primary" icon="plus" @click="handleAdd()">新增</a-button>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="leaveId"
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
          <a-divider type="vertical" v-if="bpmCheckEnum.un_submit.type === record.status"/>
          <a-dropdown v-if="bpmCheckEnum.un_submit.type === record.status">
            <a class="ant-dropdown-link">
              更多 <a-icon type="down" />
            </a>
            <a-menu slot="overlay">
              <a-menu-item>
                <a href="javascript: void(0)" @click="handleEdit(record)">修改</a>
              </a-menu-item>
              <a-menu-item>
                <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                  <template slot="title">
                    <p>确认删除吗?</p>
                  </template>
                  <a href="javascript: void(0)">删除</a>
                 </a-popconfirm>
              </a-menu-item>
            </a-menu>
          </a-dropdown>
        </span>
      </s-table>
    </a-card>

    <leave-add ref="leaveAdd" @handleOk="$refs.table.refresh(true)"/>
    <leave-edit ref="leaveEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>

import store from '@/store'
import { STable } from '@/components'
import { listLeavePage, deleteLeaveById } from '@/api/office/leave'
import { mapGetters } from 'vuex'
import { mixinDictionary } from '@/utils/mixin'
import LeaveAdd from "@/views/office/leave/LeaveAdd.vue";
import LeaveEdit from "@/views/office/leave/LeaveEdit.vue";

export default {
  name: 'LeaveList',
  mixins: [mixinDictionary],
  components: {
    LeaveEdit,
    LeaveAdd,
    STable
  },
  data () {
    return {
      treeData: [],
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
          title: '标题',
          dataIndex: 'title',
          width: 130,
          fixed: 'left',
          tooltip: true
        },
        {
          title: '请假类型',
          dataIndex: 'typeName',
          width: 90,
          fixed: 'left'
        },
        {
          title: '请假开始时间',
          dataIndex: 'startDate',
          width: 120
        },
        {
          title: '请假结束时间',
          dataIndex: 'endDate',
          width: 120
        },
        {
          title: '请假天数',
          dataIndex: 'day',
          width: 80
        },
        {
          title: '申请人',
          dataIndex: 'createPerson',
          width: 130
        },
        {
          title: '申请时间',
          dataIndex: 'createTime',
          width: 160
        },
        {
          title: '审批状态',
          dataIndex: 'status',
          width: 80,
          fixed: 'right',
          customRender: (val, rec) => {
            if (val === this.bpmCheckEnum.un_submit.type) {
              return <a-tag color="red">{rec.statusDescr}</a-tag>
            } else if (val === this.bpmCheckEnum.check.type)  {
              return <a-tag color="blue">{rec.statusDescr}</a-tag>
            } else {
              return <a-tag color="orange">{rec.statusDescr}</a-tag>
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
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
          params.applyStartDate = params.rangeDate[0].format('YYYY-MM-DD')
          params.applyEndDate = params.rangeDate[1].format('YYYY-MM-DD')
        }
        return listLeavePage(params).then(res => {
          return res.data
        }).catch(err => {
          console.log('listLeavePage catch ', err)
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
    ...mapGetters(['bpmCheckOpts', 'bpmCheckEnum'])
  },
  activated () {
    if (this.inited) {
      this.$refs.table.refresh();
    } else {
      this.inited = true;
    }
  },
  created () {
    //初始化组件获取查询缓存
    if (store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    onSearch () {
      this.$refs.table.refresh(true)
    },
    clearQueryParam () {
      this.queryParam = {}
      this.$refs.table.refresh(true)
    },
    handleDelete (record) {
      deleteLeaveById(record.leaveId).then(res => {
        this.$notification.success({
          message: '成功',
          description: `删除成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteLeaveById catch ', err)
      })
    },
    handleAdd () {
      this.$refs.leaveAdd.open()
    },
    handleEdit (record) {
      this.$refs.leaveEdit.open(record.leaveId)
    },
    handleDetail (record) {
      if (record.leaveId) {
        this.$router.push({ path: '/office/leave/detail', query: { leaveId: record.leaveId } })
      }
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    }
  }
}
</script>

<style scoped>

</style>