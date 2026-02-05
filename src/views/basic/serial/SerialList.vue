<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="类型">
                <a-select allowClear style="width: 100%" placeholder="请选择" v-model="queryParam.serialType">
                  <a-select-option :key="i.value" v-for="i in serialTypeOpts">{{i.name}}</a-select-option>
                </a-select>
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
        rowKey="serialId"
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

    <serial-add ref="serialAdd" @handleOk="$refs.table.refresh(true)"/>
    <serial-edit ref="serialEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { mapGetters } from 'vuex'
import { listSerialNumberPage, deleteSerialNumberById } from '@/api/basic/serial'
import SerialAdd from "./SerialAdd";
import SerialEdit from "./SerialEdit";

export default {
  name: 'SerialList',
  components: {
    SerialAdd,
    SerialEdit,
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
          title: '类型',
          dataIndex: 'serialTypeDescr',
          fixed: 'left',
          width: 100
        },
        {
          title: '单码',
          width: 70,
          fixed: 'left',
          dataIndex: 'serialNo'
        },
        {
          title: '省',
          width: 150,
          tooltip: true,
          dataIndex: 'provinceName'
        },
        {
          title: '省码',
          width: 70,
          dataIndex: 'provinceNo'
        },
        {
          title: '市',
          width: 150,
          tooltip: true,
          dataIndex: 'cityName'
        },
        {
          title: '市码',
          width: 70,
          dataIndex: 'cityNo'
        },
        {
          title: '区',
          width: 150,
          tooltip: true,
          dataIndex: 'areaName'
        },
        {
          title: '区码',
          width: 70,
          dataIndex: 'areaNo'
        },
        {
          title: '当前流水码值',
          width: 120,
          dataIndex: 'currentCount'
        },
        {
          title: '流水号位数',
          width: 120,
          dataIndex: 'bitDigit'
        },
        {
          title: '流水码最大值',
          width: 120,
          dataIndex: 'maxCount'
        },
        {
          title: '日期格式化',
          width: 120,
          dataIndex: 'formatDate'
        },
        {
          title: '操作',
          dataIndex: 'action',
          fixed: 'right',
          width: 120,
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        //设置查询缓存
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        return listSerialNumberPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listSerialNumberPage catch ', err)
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
  computed: {
    ...mapGetters(['serialTypeOpts'])
  },
  methods: {
    handleAdd () {
      this.$refs.serialAdd.open()
    },
    handleEdit (record) {
      this.$refs.serialEdit.open(record.serialId)
    },
    handleDelete (record) {
      deleteSerialNumberById(record.serialId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteSerialNumberById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
