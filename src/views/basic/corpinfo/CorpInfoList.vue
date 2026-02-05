<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="企业类型">
                <a-select v-model="queryParam.typeId" placeholder="请选择企业类型">
                  <a-select-option v-for="corpType in corpTypeData" :key="corpType.typeId">{{corpType.typeName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="企业名称">
                <a-input v-model="queryParam.corpName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="7" :sm="20">
              <a-form-item label="注册日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
              </a-form-item>
            </a-col>
            <a-col :md="5 || 16" :sm="16">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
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
        rowKey="corpId"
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
          <template v-if="record.checkStatus.type !== checkStatusEnum.check.type">
            <a @click="handleEdit(record)">编辑</a>
            <a-divider type="vertical" />
          </template>
          <a-dropdown>
            <a class="ant-dropdown-link">
              更多 <a-icon type="down" />
            </a>
            <a-menu slot="overlay">
              <a-menu-item v-if="record.checkStatus.type !== checkStatusEnum.check.type">
                <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认删除 {{record.name}} 吗?</p>
                    </template>
                    <a href="#">删除</a>
                 </a-popconfirm>
              </a-menu-item>
              <a-menu-item>
                <a @click="handleDetail(record)">查看</a>
              </a-menu-item>
            </a-menu>
          </a-dropdown>
        </span>
      </s-table>
    </a-card>

    <corp-info-add ref="corpinfoAdd" @handleOk="$refs.table.refresh(true)"/>
    <corp-info-edit ref="corpinfoEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listCorpPage, deleteCorpById } from '@/api/basic/corpinfo'
import { listCorpTypeAll } from '@/api/basic/corptype'
import {mapGetters} from 'vuex'
import CorpInfoAdd from "./CorpInfoAdd";
import CorpInfoEdit from "./CorpInfoEdit";

export default {
  name: 'CorpInfoList',
  components: {
    CorpInfoEdit,
    CorpInfoAdd,
    STable
  },
  data () {
    return {
      mdl: {},
      corpTypeData: [],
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
          title: '企业类型',
          fixed: 'left',
          width: 100,
          dataIndex: 'typeName'
        },
        {
          title: '企业名称',
          fixed: 'left',
          width: 200,
          dataIndex: 'corpName'
        },
        {
          title: '管理者',
          width: 100,
          dataIndex: 'staffName'
        },
        {
          title: '联系人',
          width: 100,
          dataIndex: 'rexman'
        },
        {
          title: '联系电话',
          width: 100,
          dataIndex: 'mobile'
        },
        {
          title: '所在城市',
          width: 100,
          dataIndex: 'cityName'
        },
        {
          title: '详细地址',
          width: 300,
          dataIndex: 'address'
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          width: 200,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '审核状态',
          width: 80,
          dataIndex: 'checkStatus',
          fixed: 'right',
          customRender: (val, record) => {
            if (val === this.checkStatusEnum.back.type) {
              return <a-tag color="red">{record.checkStatusDescr}</a-tag>
            } else {
              return <a-tag color="green">{record.checkStatusDescr}</a-tag>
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
        return listCorpPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listCorpPage catch ', err)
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
    ...mapGetters(['checkStatusEnum'])
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.listCorpType ()
    })
  },
  methods: {
    handleDetail (record) {
      this.$router.push({ path: '/corpmanager/corpinfodetail?corpId=' + record.corpId })
    },
    handleAdd () {
      this.$refs.corpinfoAdd.open()
    },
    handleEdit (record) {
      this.$refs.corpinfoEdit.open(record.corpId)
    },
    handleDelete (record) {
      deleteCorpById(record.corpId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteCorpById catch ', err)
      })
    },
    listCorpType () {
      listCorpTypeAll().then(res => {
        this.corpTypeData = res.data
      }).catch(err => {
        console.log('listCorpTypeAll catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
