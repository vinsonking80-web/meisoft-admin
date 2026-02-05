<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="服务名称">
                <a-input v-model="queryParam.serviceName"/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="权限名称">
                <a-input v-model="queryParam.name"/>
              </a-form-item>
            </a-col>
            <template v-if="advanced">
              <a-col :md="8" :sm="24">
                <a-form-item label="权限状态">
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
        rowKey="dataPermId"
        bordered
        :columns="columns"
        :data="loadData"
        :alert="options.alert"
        :rowSelection="options.rowSelection"
        class="pro-table ellipsis nowrap fixed">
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

    <DatapermAdd ref="datapermAdd" @handleOk="$refs.table.refresh(true)"/>
    <DatapermEdit ref="datapermEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import moment from 'moment'
import store from '@/store'
import { STable } from '@/components'
import { listDataPermPage, deleteDataPermById, disableDataPerm, enableDataPerm } from '@/api/carrier/dataperm'
import DatapermAdd from "./DatapermAdd";
import DatapermEdit from "./DatapermEdit";

export default {
  name: 'DataPermList',
  components: {
    DatapermAdd,
    DatapermEdit,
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
          title: '服务名称',
          dataIndex: 'serviceName',
          tooltip: true
        },
        {
          title: '权限名称',
          dataIndex: 'name',
          tooltip: true
        },
        {
          title: '排序号码',
          dataIndex: 'sortNumber',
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
          align: 'center'
        },
        {
          title: '说明',
          dataIndex: 'descr',
          tooltip: true
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          tooltip: true,
          align: 'center'
        },
        {
          title: '更新时间',
          dataIndex: 'lastUpdateTime',
          tooltip: true,
          align: 'center'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 150,
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam',{path: this.$route.path, queryParam: this.queryParam})
        const params = Object.assign(parameter, this.queryParam)
        return listDataPermPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listDataPermPage catch ', err)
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
      this.$refs.datapermAdd.open()
    },
    handleEdit (record) {
      this.$refs.datapermEdit.open(record.dataPermId)
    },
    handleDelete (record) {
      deleteDataPermById(record.dataPermId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteDataPermById catch ', err)
      })
    },
    handleDisable (record) {
      disableDataPerm(record.dataPermId).then(res => {
        this.$notification.success({
          message: '成功',
          description: `元素禁用成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('disableDataPerm catch ', err)
      })
    },
    handleEnable (record) {
      enableDataPerm(record.dataPermId).then(res => {
        this.$notification.success({
          message: '成功',
          description: `元素启用成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('enableDataPerm catch ', err)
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
