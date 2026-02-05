<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="版本名称">
                <a-input v-model="queryParam.name" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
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
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="upgradeId"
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

        <span slot="attach" slot-scope="text, record, index">
           <p v-for="attach in attachsToJson(text)" >
              <a :href="$filters.fileUrl(attach.path)">{{attach.name}}</a>
           </p>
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

    <AndroidUpgradeAdd ref="androidUpgradeAdd" @handleOk="$refs.table.refresh(true)"/>
    <AndroidUpgradeEdit ref="androidUpgradeEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listAndroidUpgradePage, deleteAndroidUpgradeById } from '@/api/basic/androidupgrade'
import { attachsToJson } from '@/utils/util'
import AndroidUpgradeAdd from "./AndroidUpgradeAdd";
import AndroidUpgradeEdit from "./AndroidUpgradeEdit";

export default {
  name: 'AndroidUpgradeList',
  components: {
    AndroidUpgradeAdd,
    AndroidUpgradeEdit,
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
          title: '版本名称',
          dataIndex: 'name',
          tooltip: true,
          width: 200
        },
        {
          title: '版本号',
          dataIndex: 'number',
          tooltip: true,
          width: 150
        },
        {
          title: '强制更新',
          dataIndex: 'isForce',
          width: 100,
          customRender: (text) => {
            if (text === '1') {
              return <a-tag color="red">是</a-tag>
            }
            return <a-tag color="blue">否</a-tag>
          }
        },
        {
          title: '应用类型',
          dataIndex: 'type',
          width: 100,
          customRender: (text) => {
            if (text === '1') {
              return '司机端'
            }
            if (text === '2') {
              return '货主端'
            }
            if (text === '2') {
              return '专线端'
            }
            return '内部端'
          }
        },
        {
          title: 'App附件',
          dataIndex: 'attach',
          scopedSlots: { customRender: 'attach' },
          width: 300
        },
        {
          title: '创建人',
          dataIndex: 'createPerson',
          width: 100
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          width: 170
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 150,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        return listAndroidUpgradePage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listAndroidUpgradePage catch ', err)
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
    handleAdd () {
      this.$refs.androidUpgradeAdd.open()
    },
    handleEdit (record) {
      this.$refs.androidUpgradeEdit.open(record.upgradeId)
    },
    handleDelete (record) {
      deleteAndroidUpgradeById({upgradeId: record.upgradeId}).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteAndroidUpgradeById catch ', err)
      })
    },
    attachsToJson (file) {
      return attachsToJson(file)
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
