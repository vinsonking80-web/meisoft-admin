<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="标题">
                <a-input placeholder="请输入" v-model="queryParam.title" />
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="申请日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <template v-if="advanced">
              <a-col :md="8" :sm="24">
                <a-form-item label="审批状态">
                  <a-select allowClear style="width: 100%" placeholder="请选择" v-model="queryParam.status">
                    <a-select-option :key="i.value" v-for="i in bpmCheckOpts">{{i.name}}</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
            </template>

            <a-col :md="!advanced && 8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" style="float: right; overflow: hidden;">
                <a-button type="primary" @click="onSearch">查询</a-button>
                <a-button style="margin-left: 8px" @click="clearQueryParam">重置</a-button>
                <a @click="toggleAdvanced" style="margin-left: 8px">
                  {{ advanced ? '收起' : '展开' }}
                  <a-icon :type="advanced ? 'up' : 'down'" />
                </a>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <router-link to="/office/reimbur/add">
          <a-button type="primary" icon="plus">新增</a-button>
        </router-link>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="reimburId"
        bordered
        :columns="columns"
        :data="loadData"
        class="pro-table ellipsis nowrap fixed"
      >
        <span slot="action" slot-scope="text, record">
          <a href="javascript: void(0)" @click="handleDetail(record)">详情</a>
          <a-divider type="vertical" v-if="bpmCheckEnum.un_submit.type === record.status.type || bpmCheckEnum.back_start.type === record.status.type"/>
          <a-dropdown v-if="bpmCheckEnum.un_submit.type === record.status.type || bpmCheckEnum.back_start.type === record.status.type">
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
  </div>
</template>

<script>

import store from '@/store'
import { STable } from '@/components'
import { listFeeReimburPage, deleteFeeReimburById } from '@/api/office/reimbur'
import { mapGetters } from 'vuex'
import { mixinDictionary } from '@/utils/mixin'

export default {
  name: 'FeeReimburList',
  mixins: [mixinDictionary],
  components: {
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
          title: '申请标题',
          dataIndex: 'title',
          width: 200,
          tooltip: true
        },
        {
          title: '报销金额',
          dataIndex: 'amount',
          width: 100,
          align: 'center'
        },
        {
          title: '申请人公司',
          dataIndex: 'corpName',
          width: 200,
          tooltip: true,
          align: 'center'
        },
        {
          title: '申请人部门',
          dataIndex: 'deptName',
          width: 150,
          tooltip: true,
          align: 'center'
        },
        {
          title: '申请人',
          dataIndex: 'createPersonName',
          width: 130,
          align: 'center'
        },
        {
          title: '申请日期',
          dataIndex: 'createTime',
          width: 150,
          align: 'center'
        },
        {
          title: '审批状态',
          dataIndex: 'status',
          width: 100,
          align: 'center',
          fixed: 'right',
          customRender: val => {
            if (val.status === this.bpmCheckEnum.un_submit.type) {
              return <a-tag color="red">{val.descr}</a-tag>
            } else if (val.status === this.bpmCheckEnum.check_ling.type)  {
              return <a-tag color="blue">{val.descr}</a-tag>
            } else if (val.status === this.bpmCheckEnum.back_start.type)  {
              return <a-tag color="red">{val.descr}</a-tag>
            } else {
              return <a-tag color="orange">{val.descr}</a-tag>
            }
          }
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 130,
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
        return listFeeReimburPage(params).then(res => {
          return res.data
        }).catch(err => {
          console.log('listFeeReimburPage catch ', err)
        })
      }
    }
  },
  computed: {
    ...mapGetters(['bpmCheckOpts', 'bpmCheckEnum'])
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
      deleteFeeReimburById(record.reimburId).then(res => {
        this.$notification.success({
          message: '成功',
          description: `删除成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteFeeReimburById catch ', err)
      })
    },
    handleEdit (record) {
      if (record.reimburId) {
        if (this.bpmCheckEnum.back_start.type === record.status.type) {
          this.$router.push({ path: '/office/reimbur/backEdit', query: { businessKey: record.reimburId } })
        } else {
          this.$router.push({ path: '/office/reimbur/edit', query: { reimburId: record.reimburId } })
        }
      }
    },
    handleDetail (record) {
      if (record.reimburId) {
        this.$router.push({ path: '/office/reimbur/detail', query: { reimburId: record.reimburId } })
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