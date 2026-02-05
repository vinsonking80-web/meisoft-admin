<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="标的编号">
                <a-input v-model="queryParam.zhaobiaoId" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="发布日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="$refs.table.refresh(true)" style="margin-right: 8px">查询</a-button>
                <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
                <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button style="margin-left: 8px" type="primary" @click="biaoTag">单线竞标</a-button>
        <a-button  style="border: red solid 1px;color: red">标的竞标</a-button>
      </div>

      <s-table
        ref="table"
        size="default"
        rowKey="zhaobiaoId"
        :scroll="{x:true}"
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

            <a @click="handleEdit(record)">查询报价</a>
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
  import { listHostTerminalLobbyPage} from '@/api/source/graborder'

  export default {
    name: 'FullcarfinalList',
    components: {
      STable
    },
    data () {
      return {
        mdl: {},
        // 高级搜索 展开/关闭
        advanced: false,
        downloading: false,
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
            title: '标的编号',
            width: 200,
            align: 'center',
            fixed: 'left',
            dataIndex: 'zhaobiaoId'
          },
          {
            title: '客户名称',
            width: 100,
            align: 'left',
            dataIndex: 'corpName'
          },
          {
            title: '起始地',
            width: 100,
            align: 'center',
            dataIndex: 'fromCityName'
          },
          {
            title: '目的地',
            width: 100,
            align: 'center',
            dataIndex: 'toCityName'
          },
          {
            title: '承运开始时间',
            width: 120,
            dataIndex: 'fromDate'
          },
          {
            title: '承运结束时间',
            width: 120,
            dataIndex: 'toDate'
          },
          {
            title: '线路条数',
            width: 100,
            align: 'center',
            dataIndex: 'count'
          },
          {
            title: '创建时间',
            align: 'center',
            width: 260,
            dataIndex: 'createTime'
          },

          {
            title: '报价人数',
            width: 100,
            fixed: 'right',
            align: 'center',
            dataIndex: 'priceCount',
            customRender: (text) => {
              return <a-tag color="red">{text}</a-tag>
            }
          },
          {
            title: '竞标结束时间',
            width: 170,
            fixed: 'right',
            align: 'center',
            dataIndex: 'stopDate',
            customRender: (text) => {
              return <a-tag color="red">{text}</a-tag>
            }
          },
          {
            title: '操作',
            dataIndex: 'action',
            align: 'center',
            width: 80,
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
              params.startCreateTime = params.rangeDate[0].format('YYYY-MM-DD')
              params.endCreateTime = params.rangeDate[1].format('YYYY-MM-DD')
          }
          return listHostTerminalLobbyPage(params)
            .then(res => {
              return res.data
            }).catch(err => {
              console.log('listHostTerminalLobbyPage catch ', err)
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
      if(store.getters.pageQueryParam.has(this.$route.path)) {
        this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
      }
    },
    methods: {
      handleEdit (record) {
        this.$router.push({ path: '/lobby/biaoterminal/edit?zhaobiaoId=' + record.zhaobiaoId })
      },
      handleExport () {

      },
      biaoTag(){
        this.$router.push({ path: '/goodssource/lineterminal/list' })
      },
      onSelectChange (selectedRowKeys, selectedRows) {
        this.selectedRowKeys = selectedRowKeys
        this.selectedRows = selectedRows
      }
    }
  }
</script>
