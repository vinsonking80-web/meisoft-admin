<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="通知标题">
                <a-input placeholder="请输入" v-model="queryParam.title" />
              </a-form-item>
            </a-col>
            <a-col :md="5" :sm="16">
              <a-form-item label="通知状态">
                <a-select allowClear style="width: 100%" placeholder="请选择" v-model="queryParam.status">
                  <a-select-option :key="i.value" v-for="i in officeOpts">{{i.name}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="20">
              <a-form-item label="发布日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>

            <a-col :md="!advanced && 5 || 16" :sm="16">
              <span class="table-page-search-submitButtons" style="float: right; overflow: hidden;">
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
        rowKey="noticeId"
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
          <a href="javascript: void(0)" @click="handleDetail(record)">详情</a>
          <a-divider type="vertical" />

          <a-dropdown>
            <a class="ant-dropdown-link">
              更多 <a-icon type="down" />
            </a>
            <a-menu slot="overlay">
              <a-menu-item >
                <a-popconfirm @confirm="handlePublish(record)" okText="是" cancelText="否">
                  <template slot="title">
                    <p>是否发布?</p>
                  </template>
                  <a href="javascript: void(0)">发布</a>
                 </a-popconfirm>
              </a-menu-item>
              <a-menu-item>
                <a-popconfirm @confirm="handleCancelPublish(record)" okText="是" cancelText="否">
                  <template slot="title">
                    <p>是否取消发布?</p>
                  </template>
                  <a href="javascript: void(0)">取消</a>
                 </a-popconfirm>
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

    <NoticeAdd ref="noticeAdd" @handleOk="$refs.table.refresh(true)"/>
    <NoticeEdit ref="noticeEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>

  import store from '@/store'
  import { STable } from '@/components'
  import { listNoticePage, deleteNoticeById, pushNotice, unPushNotice } from '@/api/office/notice'
  import { mapGetters } from 'vuex'
  import NoticeAdd from "./NoticeAdd";
  import NoticeEdit from "./NoticeEdit";

  export default {
    name: 'NoticeList',
    components: {
      NoticeAdd,
      NoticeEdit,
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
            width: 40,
            align: 'center',
            fixed: 'left',
            scopedSlots: { customRender: 'serial' }
          },
          {
            title: '新闻标题',
            dataIndex: 'title',
            width: 290,
            tooltip: true
          },
          {
            title: '发布日期',
            dataIndex: 'createTime',
            width: 130,
            tooltip: true,
            align: 'center'
          },
          {
            title: '新闻状态',
            dataIndex: 'status',
            width: 50,
            align: 'center',
            fixed: 'right'
          },
          {
            title: '操作',
            dataIndex: 'action',
            width: 100,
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
            params.pushStartDate = params.rangeDate[0].format('YYYY-MM-DD')
            params.pushEndDate = params.rangeDate[1].format('YYYY-MM-DD')
          }
          return listNoticePage(params).then(res => {
            return res.data
          }).catch(err => {
            console.log('listNoticePage catch ', err)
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
      if (store.getters.pageQueryParam.has(this.$route.path)) {
        this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
      }
    },
    methods: {
      handleAdd () {
        this.$refs.noticeAdd.open()
      },
      handleEdit (record) {
        this.$refs.noticeEdit.open(record.noticeId)
      },
      handleDelete (record) {
        deleteNoticeById(record.noticeId).then(res => {
          this.$notification.success({
            message: '成功',
            description: `删除成功`
          })
          this.$refs.table.refresh(true)
        }).catch(err => {
          console.log('deleteNoticeById catch ', err)
        })
      },
      handleDetail (record) {
        if (record.noticeId) {
          this.$router.push({ path: '/office/notice/detail', query: { noticeId: record.noticeId } })
        }
      },
      // 发布
      handlePublish (record) {
        if (record.noticeId) {
          pushNotice(record.noticeId).then(res => {
            this.$notification.success({
              message: '成功',
              description: `发布成功`
            })
            this.$refs.table.refresh(true)
          }).catch(err => {
            console.log('pushNotice catch ', err)
          })
        }
      },
      // 取消发布
      handleCancelPublish (record) {
        if (record.noticeId) {
          unPushNotice(record.noticeId).then(res => {
            this.$notification.success({
              message: '成功',
              description: `取消发布成功`
            })
            this.$refs.table.refresh(true)
          }).catch(err => {
            console.log('unPushNotice catch ', err)
          })
        }
      }
    }
  }
</script>