<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="车牌号码">
                <a-input v-model="queryParam.carNo" placeholder=""/>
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
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
      </div>

      <s-table
        ref="table"
        size="small"
        rowKey="carId"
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
          <template>
            <a @click="localization(record)">定位 </a>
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
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listCarPage, deleteCarById } from '@/api/basic/carinfo'
import {mapGetters} from 'vuex'

export default {
  name: 'CarInfoList',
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
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '车牌号码',
          width: 100,
          fixed: 'left',
          dataIndex: 'carNo'
        },
        {
          title: '车牌类型',
          width: 100,
          fixed: 'left',
          dataIndex: 'carNoTypeDescr'
        },
        {
          title: '车型',
          width: 90,
          dataIndex: 'typeName'
        },
        {
          title: '车长',
          width: 90,
          dataIndex: 'lengthName'
        },
        {
          title: '载重',
          width: 90,
          dataIndex: 'weight'
        },
        {
          title: '车辆品牌',
          width: 100,
          dataIndex: 'brandName'
        },
        {
          title: '车辆识别代码',
          width: 130,
          dataIndex: 'identificationNo'
        },
        {
          title: '发动机',
          width: 100,
          dataIndex: 'engineName'
        },
        {
          title: '发动机号',
          width: 100,
          dataIndex: 'engineNo'
        },
        {
          title: '拖挂轮轴',
          width: 100,
          dataIndex: 'axleName'
        },
        {
          title: '车辆轴数',
          width: 100,
          dataIndex: 'axisName'
        },
        {
          title: '尾板承重',
          width: 100,
          dataIndex: 'pygidiumName'
        },
        {
          title: '创建时间',
          width: 200,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '更新时间',
          width: 200,
          dataIndex: 'lastUpdateTime',
          sorter: true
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
        return listCarPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listCarPage catch ', err)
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
  methods: {
    handleAdd () {
      this.$router.push({ path: '/carmanager/carinfoadd' })
    },
    handleEdit (record) {
      this.$router.push({ path: '/carmanager/carinfoedit?carId=' + record.carId })
    },
    handleDetail (record) {
      this.$router.push({ path: '/carmanager/carinfodetail?carId=' + record.carId })
    },
    localization (record) {
      this.$router.push({ path: '/carmanager/carmap/index', query: {carNo: record.carNo} })
    },
    handleDelete (record) {
      deleteCarById(record.carId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteCarById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
