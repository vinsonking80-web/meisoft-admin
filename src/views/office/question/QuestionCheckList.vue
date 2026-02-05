<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="企业名称">
                <a-input placeholder="请输入" v-model="queryParam.corpName" />
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="提交日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>

            <template v-if="advanced">
              <a-col :md="8" :sm="24">
                <a-form-item label="问题状态">
                  <a-select allowClear style="width: 100%" placeholder="请选择" v-model="queryParam.status">
                    <a-select-option :key="i.value" v-for="i in questionStatusOpts">{{i.name}}</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
              <a-col :md="8" :sm="24">
                <a-form-item label="提交人">
                  <a-input placeholder="请输入" v-model="queryParam.submitPersonName" />
                </a-form-item>
              </a-col>
              <a-col :md="8" :sm="24">
                <a-form-item label="安排人">
                  <a-input placeholder="请输入" v-model="queryParam.planPersonName" />
                </a-form-item>
              </a-col>
              <a-col :md="8" :sm="24">
                <a-form-item label="经办人">
                  <a-input placeholder="请输入" v-model="queryParam.handlePersonName" />
                </a-form-item>
              </a-col>
              <a-col :md="8" :sm="24">
                <a-form-item label="检查人">
                  <a-input placeholder="请输入" v-model="queryParam.checkPersonName" />
                </a-form-item>
              </a-col>
            </template>

            <a-col :md="!advanced && 8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" style="float: right; overflow: hidden;">
                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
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
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="questionId"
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
            <a @click="handleDetail(record)">查看</a>
            <a-divider type="vertical" v-if="record.status.type === questionStatusEnum.check.type"/>
            <a @click="handleCheck(record)" v-if="record.status.type === questionStatusEnum.check.type">检查</a>
          </template>
        </span>
      </s-table>
    </a-card>
  </div>
</template>

<script>
import moment from 'moment'
import store from '@/store'
import { STable } from '@/components'
import { listQuestionCheckPage } from '@/api/office/question'
import {mixinDictionary} from '@/utils/mixin';
import {mapGetters} from 'vuex';

export default {
  name: 'QuestionCheckList',
  mixins: [mixinDictionary],
  components: {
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
          width: 60,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '企业名称',
          width: 200,
          tooltip: true,
          dataIndex: 'corpName'
        },
        {
          title: '模块',
          width: 150,
          tooltip: true,
          dataIndex: 'moduleName'
        },
        {
          title: '问题描述',
          width: 300,
          tooltip: true,
          dataIndex: 'descr'
        },
        {
          title: '问题状态',
          width: 100,
          dataIndex: 'status',
          customRender: val => {
            if (val.status === this.questionStatusEnum.back.type) {
              return <a-tag color="red">{val.descr}</a-tag>
            } else {
              return <a-tag color="green">{val.descr}</a-tag>
            }
          }
        },
        {
          title: '要求完成时间',
          width: 130,
          tooltip: true,
          dataIndex: 'claimEndDate'
        },
        {
          title: '提交人',
          width: 100,
          dataIndex: 'submitPersonName'
        },
        {
          title: '提交时间',
          width: 160,
          dataIndex: 'submitTime'
        },
        {
          title: '安排人',
          width: 100,
          dataIndex: 'planPersonName'
        },
        {
          title: '安排时间',
          width: 160,
          dataIndex: 'planTime'
        },
        {
          title: '经办人',
          width: 100,
          dataIndex: 'handlePersonName'
        },
        {
          title: '经办时间',
          width: 160,
          dataIndex: 'handleTime'
        },
        {
          title: '处理结果',
          width: 300,
          tooltip: true,
          dataIndex: 'result'
        },
        {
          title: '检查次数',
          width: 100,
          dataIndex: 'checkCount'
        },
        {
          title: '检查人',
          width: 100,
          dataIndex: 'checkPersonName'
        },
        {
          title: '检查时间',
          width: 160,
          dataIndex: 'checkTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 200,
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
          params.submitStartDate = params.rangeDate[0].format('YYYY-MM-DD')
          params.submitEndDate = params.rangeDate[1].format('YYYY-MM-DD')
        }
        return listQuestionCheckPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listQuestionCheckPage catch ', err)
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
    ...mapGetters(['questionStatusOpts', 'questionStatusEnum'])
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    clearQueryParam() {
      this.queryParam = {}
      this.$refs.table.refresh(true)
    },
    handleDetail (record) {
      if (record.questionId) {
        this.$router.push({ path: '/question/register/detail', query: { questionId: record.questionId } })
      }
    },
    handleCheck (record) {
      if (record.questionId) {
        this.$router.push({ path: '/question/registercheck/check', query: { questionId: record.questionId } })
      }
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
