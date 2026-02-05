<template>
  <div>
    <a-card class="card" :bordered="false">
    <div class="table-page-search-wrapper">
      <a-form layout="inline">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item label="页面名称">
              <a-input v-model="queryParam.name" placeholder=""/>
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item label="访问地址">
              <a-input v-model="queryParam.accessAddress" style="width: 100%"/>
            </a-form-item>
          </a-col>

          <template v-if="advanced">
            <a-col :md="8" :sm="24">
              <a-form-item label="内部页面">
                <a-select v-model="queryParam.isInternal" placeholder="请选择">
                  <a-select-option value="1">是</a-select-option>
                  <a-select-option value="0">否</a-select-option>
                  <!--<a-select-option value="2">运行中</a-select-option>-->
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="页面状态">
                <a-select v-model="queryParam.isEnable" placeholder="请选择">
                  <a-select-option value="1">启用</a-select-option>
                  <a-select-option value="0">禁用</a-select-option>
                  <!--<a-select-option value="2">运行中</a-select-option>-->
                </a-select>
              </a-form-item>
            </a-col>
          </template>
          <a-col :md="!advanced && 8 || 24" :sm="24">
            <span class="table-page-search-submitButtons" :style="advanced && { float: 'right', overflow: 'hidden' } || {} ">
              <a-button type="primary" @click="$refs.table.refresh(true)">查询</a-button>
              <a-button style="margin-left: 8px" @click="() => queryParam = {}">重置</a-button>
              <a @click="toggleAdvanced" style="margin-left: 8px">
                {{ advanced ? '收起' : '展开' }}
                <a-icon :type="advanced ? 'up' : 'down'"/>
              </a>
            </span>
          </a-col>
        </a-row>
      </a-form>
    </div>
    </a-card>

    <a-card class="card" :bordered="false" style="margin-top: 10px">
    <div class="table-operator">
      <a-button type="primary" icon="plus" @click="handleAdd()">新建</a-button>
      <a-dropdown v-if="selectedRowKeys.length > 0">
        <a-menu slot="overlay">
          <a-menu-item key="1"><a-icon type="delete" />删除</a-menu-item>
          <!-- lock | unlock -->
          <a-menu-item key="2"><a-icon type="lock" />锁定</a-menu-item>
        </a-menu>
        <a-button style="margin-left: 8px">
          批量操作 <a-icon type="down" />
        </a-button>
      </a-dropdown>
    </div>

    <s-table
      ref="table"
      size="small"
      rowKey="pageId"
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
      <span slot="avatar" slot-scope="text, record, index">
        <a-avatar slot="avatar" size="large" shape="square" :src="text"/>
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
              <a href="#" @click="handleClone(record)">克隆</a>
            </a-menu-item>
            <a-menu-item v-if="record.isEnable === '1'">
              <a-popconfirm @confirm="handleDisable(record)" okText="是" cancelText="否">
                  <template slot="title">
                    <p>确认禁用 {{record.name}} 吗?</p>
                  </template>
                  <a href="#">禁用</a>
               </a-popconfirm>
            </a-menu-item>
            <a-menu-item v-if="record.isEnable === '0'">
              <a-popconfirm @confirm="handleEnable(record)" okText="是" cancelText="否">
                  <template slot="title">
                    <p>确认启用 {{record.name}} 吗?</p>
                  </template>
                  <a href="#">启用</a>
               </a-popconfirm>
            </a-menu-item>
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

    <PageAdd ref="pageAdd" @handleOk="$refs.table.refresh(true)"/>
    <PageEdit ref="pageEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import moment from 'moment'
import store from '@/store'
import { STable } from '@/components'
import { listPagePage, deletePageById, disablePage, enablePage } from '@/api/carrier/page'
import PageAdd from "./PageAdd";
import PageEdit from "./PageEdit";

export default {
  name: 'PageList',
  components: {
    PageAdd,
    PageEdit,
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
          title: '页面名称',
          dataIndex: 'name',
          width: 170,
          fixed: 'left',
          tooltip: true
        },
        {
          title: '访问地址',
          dataIndex: 'accessAddress',
          width: 250,
          tooltip: true
        },
        {
          title: '组件路径',
          dataIndex: 'component',
          width: 250,
          tooltip: true
        },
        {
          title: '内部页面',
          dataIndex: 'isInternalDescr',
          width: 90,
          align: 'center'
        },
        {
          title: '状态',
          dataIndex: 'isEnable',
          customRender: (text) => {
            if (text === '0') {
              return <a-tag color="red">禁用</a-tag>
            }
            return <a-tag color="blue">启用</a-tag>
          },
          width: 80,
          align: 'center'
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          width: 160,
          tooltip: true
        },
        {
          title: '更新时间',
          dataIndex: 'lastUpdateTime',
          width: 160,
          tooltip: true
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
        store.dispatch('SetPageQueryParam',{path: this.$route.path, queryParam: this.queryParam})
        const params = Object.assign(parameter, this.queryParam)
        return listPagePage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listPagePage catch ', err)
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
      this.$refs.pageAdd.open()
    },
    handleEdit (record) {
      this.$refs.pageEdit.open(record.pageId)
    },
    handleClone (record) {
      this.$refs.pageAdd.open(record.pageId)
    },
    handleDelete (record) {
      deletePageById(record.pageId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deletePageById catch ', err)
      })
    },
    handleDisable (record) {
      disablePage(record.pageId).then(res => {
        this.$notification.success({
          message: '成功',
          description: `页面禁用成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('disablePage catch ', err)
      })
    },
    handleEnable (record) {
      enablePage(record.pageId).then(res => {
        this.$notification.success({
          message: '成功',
          description: `页面启用成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('enablePage catch ', err)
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
      this.queryParam = {
        date: moment(new Date())
      }
    }
  }
}
</script>
