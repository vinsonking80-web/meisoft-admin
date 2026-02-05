<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="字典名称">
                <a-input v-model="queryParam.name" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="字典分类">
                <a-input v-model="queryParam.category" style="width: 100%"/>
              </a-form-item>
            </a-col>

            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'right', overflow: 'hidden' } || {} ">
                <a-button type="primary" htmlType="submit" @click="$refs.table.refresh(true)">查询</a-button>
                <a-button style="margin-left: 8px" @click="resetSearchForm">重置</a-button>
              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <div class="table-operator">
        <a-button type="primary" icon="plus" @click="handleAdd()">新建</a-button>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="dictId"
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
          <a-dropdown>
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

    <dict-add ref="dictAdd" @handleOk="$refs.table.refresh(true)"/>
    <dict-edit ref="dictEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listDictionaryPage, deleteDictionaryById } from '@/api/basic/dictionary'
import DictAdd from "./DictAdd";
import DictEdit from "./DictEdit";

export default {
  name: 'DictList',
  components: {
    DictAdd,
    DictEdit,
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
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '字典分类',
          dataIndex: 'category',
          width: 120
        },
        {
          title: '字典名称',
          dataIndex: 'name',
          width: 120
        },
        {
          title: '字典值',
          dataIndex: 'value',
          width: 90
        },
        {
          title: '说明',
          dataIndex: 'descr'
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          width: 160
        },
        {
          title: '更新时间',
          dataIndex: 'lastUpdateTime',
          width: 160
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 130,
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam',{path: this.$route.path, queryParam: this.queryParam})
        const params = Object.assign(parameter, this.queryParam)

        if (params.name === '') {
          params.name = null
        }

        if (params.category === '') {
          params.category = null
        }

        return listDictionaryPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listDictionaryPage catch ', err)
          })
      },
      selectedRowKeys: [],
      selectedRows: [],

      // custom table alert & rowSelection
      options: {
        alert: { show: true, clear: () => { this.selectedRowKeys = [] } },
        rowSelection: {
          selectedRowKeys: this.selectedRowKeys,
          onChange: this.onSelectChange
        }
      },
      optionAlertShow: false
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path);
    }
  },
  methods: {
    handleAdd () {
      this.$refs.dictAdd.open()
    },
    handleEdit (record) {
      this.$refs.dictEdit.open(record.dictId)
    },
    handleDelete (record) {
      deleteDictionaryById(record.dictId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteDictionaryById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    resetSearchForm () {
      this.queryParam = {}
      this.$refs.table.refresh(true)
    }
  }
}
</script>
