<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="货源编号">
                <a-input v-model="queryParam.goodsSourceId" placeholder=""/>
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

            <template v-if="advanced">
              <a-col :md="8" :sm="24">
                <a-form-item label="货源状态">
                  <a-select allowClear style="width: 100%" placeholder="请选择" v-model="queryParam.status">
                    <a-select-option :key="i.value" v-for="i in goodsSourceStatusOpts">{{i.name}}</a-select-option>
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
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
        <a-dropdown>
          <a-menu slot="overlay" @click="handleDownloadTemplate">
            <a-menu-item key="1">
              <a-icon type="download" />
              下载模板
            </a-menu-item>
          </a-menu>
          <a-button type="primary" icon="import" :loading='downloading' @click="openUpload">导入</a-button>
        </a-dropdown>
      </div>

      <s-table
        ref="table"
        size="default"
        rowKey="goodsSourceId"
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
            <a-divider type="vertical" v-if="record.status.type === goodsSourceStatusEnum.wait_check.type"/>
          </template>
          <a-dropdown v-if="record.status.type === goodsSourceStatusEnum.wait_check.type">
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

    <!--货源导入方式添加-->
    <upload
      ref="upload"
      v-model="fileList"
      :customFileUploadApi="fileApi"
      :isBackRes="true"
      :isHeaders="true"
      style="display: none"
      :includes-file-suffix="['xls', 'xlsx']"
      @changeDone="handleUploaded"
    />
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listHostGoodsSourcePage, deleteShipGoodsSourceById, exportShipGoodsSource } from '@/api/source/graborder'
import Upload from "@/views/components/upload/Upload"
import { downloadExcel } from '@/utils/download'
import { isEmpty } from 'lodash'
import { mapGetters } from 'vuex'
import { downloadTemplate, exportExcel } from '@/api/easyexcel/excel'

export default {
  name: 'FullcarorderList',
  components: {
    STable,Upload
  },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: true,
      // 查询参数
      queryParam: {},
      downloading: false,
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
          title: '货源编号',
          width: 200,
          align: 'center',
          fixed: 'left',
          tooltip: true,
          dataIndex: 'goodsSourceId'
        },
        {
          title: '状态',
          width: 80,
          dataIndex: 'status',
          align: 'center',
          fixed: 'left',
          tooltip: true,
          customRender: (text) => {
            if (text) {
              return text.descr
            }
            return ''
          }
        },
        {
          title: '客户名称',
          width: 200,
          tooltip: true,
          dataIndex: 'custName'
        },
        {
          title: '机构名称',
          width: 200,
          tooltip: true,
          dataIndex: 'corpName'
        },
        {
          title: '起发省',
          width: 150,
          tooltip: true,
          dataIndex: 'fromProvinceName'
        },
        {
          title: '起发市',
          width: 150,
          tooltip: true,
          dataIndex: 'fromCityName'
        },
        {
          title: '起发区',
          width: 150,
          tooltip: true,
          dataIndex: 'fromAreaName'
        },
        {
          title: '目的省',
          width: 150,
          tooltip: true,
          dataIndex: 'toProvinceName'
        },
        {
          title: '目的市',
          width: 150,
          tooltip: true,
          dataIndex: 'toCityName'
        },
        {
          title: '目的区',
          width: 150,
          tooltip: true,
          dataIndex: 'toAreaName'
        },
        {
          title: '货物名称',
          width: 120,
          tooltip: true,
          dataIndex: 'goodsName'
        },
        {
          title: '抢单截止时间',
          width: 150,
          tooltip: true,
          dataIndex: 'stopDate'
        },
        {
          title: '要求装车时间',
          width: 150,
          tooltip: true,
          dataIndex: 'loadDate'
        },
        {
          title: '货物包装',
          width: 100,
          tooltip: true,
          dataIndex: 'packageName'
        },
        {
          title: '需求车型',
          width: 100,
          tooltip: true,
          dataIndex: 'typeName'
        },
        {
          title: '需求车长',
          width: 150,
          tooltip: true,
          dataIndex: 'lengthName'
        },
        {
          title: '装货方式',
          width: 120,
          tooltip: true,
          dataIndex: 'loadStyleName'
        },
        {
          title: '结算方式',
          width: 120,
          tooltip: true,
          dataIndex: 'payStyleName'
        },
        {
          title: '重量(吨)',
          width: 100,
          tooltip: true,
          dataIndex: 'weight'
        },
        {
          title: '体积(方)',
          width: 100,
          tooltip: true,
          dataIndex: 'volume'
        },
        {
          title: '数量',
          width: 100,
          tooltip: true,
          dataIndex: 'qty'
        },
        {
          title: '代收货款',
          width: 100,
          tooltip: true,
          dataIndex: 'helpAmt'
        },
        {
          title: '运费报价',
          width: 100,
          tooltip: true,
          dataIndex: 'biddingPrice'
        },
        {
          title: '创建时间',
          width: 170,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '抢单方式',
          width: 100,
          dataIndex: 'getorder',
          fixed: 'right',
          customRender: (text) => {
            if (text === this.goodsSourceMethodEnum.bidding.type) {
              return this.goodsSourceMethodEnum.bidding.descr
            }
            return this.goodsSourceMethodEnum.grab.descr
          }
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
        store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.queryParam })
        const params = Object.assign(parameter, this.queryParam)
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
            params.startCreateTime = params.rangeDate[0].format('YYYY-MM-DD')
            params.endCreateTime = params.rangeDate[1].format('YYYY-MM-DD')
        }
        return listHostGoodsSourcePage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listHostGoodsSourcePage catch ', err)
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
      },
      fileList: [],
      fileApi: process.env.VUE_APP_BASE_API + '/easyexcel/importExcel?serviceName=shipGoodsSourceExcelService'
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  computed: {
    ...mapGetters(['goodsSourceStatusOpts', 'goodsSourceStatusEnum', 'goodsSourceMethodEnum'])
  },
  methods: {
    toggleAdvanced () {
      this.advanced = !this.advanced
    },
    openUpload() {
      // 清空上传列表
      this.fileList = [];
      this.$nextTick(() => {
        this.$refs.upload && this.$refs.upload.openUpload();
      });
    },
    // 处理下载模板
    handleDownloadTemplate() {
      this.downloading = true
      downloadTemplate({templateName: '/imp/goodsSource.xlsx'}).then(res => {
        downloadExcel(res)
      }).catch(err => {
        console.log('downloadTemplate catch ', err)
      }).finally(() => {
        this.downloading = false
      })
    },
    handleUploaded(fileList) {
      this.$refs.table.refresh(true);
    },
    handleExport () {
      const params = {
        fileName: '发布货源',
        serviceName: 'shipGoodsSourceExcelService'
      }
      this.downloading = true
      exportExcel(this.queryParam, params).then(res => {
        downloadExcel(res)
      }).catch(err => {
        console.log('exportExcel catch ', err)
      }).finally(() => {
        this.downloading = false
      })
    },
    handleAdd () {
      this.$router.push({ path: '/goodssource/goodsresourceadd' })
    },
    handleEdit (record) {
      this.$router.push({ path: '/goodssource/goodsresourceedit?goodsSourceId=' + record.goodsSourceId })
    },
    handleDelete (record) {
      deleteShipGoodsSourceById(record.goodsSourceId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteShipGoodsSourceById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>
