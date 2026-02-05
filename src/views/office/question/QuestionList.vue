<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <corp-select-form
                label="货主公司"
                :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
                requiredMessages="请输入货主公司"
                required
              />
            </a-col>
            <a-col :md="5" :sm="20">
              <a-form-item label="问题状态">
                <a-select allowClear style="width: 100%" placeholder="请选择" v-model="queryParam.status">
                  <a-select-option :key="i.value" v-for="i in questionStatusOpts">{{i.name}}</a-select-option>
                </a-select>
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
            <a-col :md="5 || 16" :sm="16">
              <span class="table-page-search-submitButtons" style="float: right; overflow: hidden;">
                <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
                <a-button style="margin-left: 8px" @click="clearQueryParam">重置</a-button>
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
        rowKey="questionId"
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
            <a-divider type="vertical" v-if="record.status.type === questionStatusEnum.submit.type"/>
            <a @click="handleEdit(record)" v-if="record.status.type === questionStatusEnum.submit.type">编辑</a>
            <a-divider type="vertical" v-if="record.status.type === questionStatusEnum.submit.type"/>
          </template>
          <a-dropdown v-if="record.status.type === questionStatusEnum.submit.type">
            <a class="ant-dropdown-link">
              更多 <a-icon type="down" />
            </a>
            <a-menu slot="overlay">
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

    <QuestionAdd ref="questionAdd" @handleOk="$refs.table.refresh(true)"/>
    <QuestionEdit ref="questionEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listQuestionPage, deleteQuestionById } from '@/api/office/question'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"
import {mixinDictionary} from '@/utils/mixin';
import {mapGetters} from 'vuex';
import QuestionAdd from "./QuestionAdd";
import QuestionEdit from "./QuestionEdit";

export default {
  name: 'QuestionList',
  mixins: [mixinDictionary],
  components: {
    QuestionAdd,
    QuestionEdit,
    CorpSelectForm,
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
        return listQuestionPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listQuestionPage catch ', err)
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
    handleAdd () {
      this.$refs.questionAdd.open()
    },
    handleEdit (record) {
      this.$refs.questionEdit.open(record.questionId)
    },
    handleDelete (record) {
      deleteQuestionById(record.questionId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteQuestionById catch ', err)
      })
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    }
  }
}
</script>
