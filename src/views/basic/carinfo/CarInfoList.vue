<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
            <a-form-item label="车牌号码">
              <a-input v-model="queryParam.carNo" placeholder=""/>
            </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="常跑线路">
                <a-input v-model="queryParam.roadName" placeholder=""/>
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

    <car-info-add ref="carinfoAdd" @handleOk="$refs.table.refresh(true)"/>
    <car-info-edit ref="carinfoEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listCarPage, deleteCarById } from '@/api/basic/carinfo'
import {mapGetters} from 'vuex'
import Upload from "@/views/components/upload/Upload"
import { downloadExcel } from '@/utils/download'
import { downloadTemplate, exportExcelByTemplate } from '@/api/easyexcel/excel'
import CarInfoAdd from "./CarInfoAdd";
import CarInfoEdit from "./CarInfoEdit";

export default {
  name: 'CarInfoList',
  components: {
    CarInfoEdit,
    CarInfoAdd,
    STable,
    Upload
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
          sorter: true,
          dataIndex: 'carNo'
        },
        {
          title: '常跑线路',
          width: 100,
          fixed: 'left',
          sorter: true,
          dataIndex: 'roadName'
        },
        {
          title: '车牌颜色',
          width: 100,
          fixed: 'left',
          sorter: true,
          dataIndex: 'colorName'
        },
        {
          title: '车型',
          width: 90,
          sorter: true,
          dataIndex: 'typeName'
        },
        {
          title: '车长',
          width: 90,
          sorter: true,
          dataIndex: 'lengthName'
        },
        {
          title: '载重',
          width: 90,
          sorter: true,
          dataIndex: 'weight'
        },
        {
          title: '车辆品牌',
          width: 100,
          sorter: true,
          dataIndex: 'brandName'
        },
        {
          title: '车辆识别代码',
          width: 130,
          sorter: true,
          dataIndex: 'identificationNo'
        },
        {
          title: '发动机',
          width: 100,
          sorter: true,
          dataIndex: 'engineName'
        },
        {
          title: '发动机号',
          width: 100,
          sorter: true,
          dataIndex: 'engineNo'
        },
        {
          title: '拖挂轮轴',
          width: 100,
          sorter: true,
          dataIndex: 'axleName'
        },
        {
          title: '车辆轴数',
          width: 100,
          sorter: true,
          dataIndex: 'axisName'
        },
        {
          title: '尾板承重',
          width: 100,
          sorter: true,
          dataIndex: 'pygidiumName'
        },
        {
          title: '创建人',
          width: 100,
          sorter: true,
          dataIndex: 'createPerson'
        },
        {
          title: '创建时间',
          width: 160,
          sorter: true,
          dataIndex: 'createTime'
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
      },
      downloading: false,
      fileList: [],
      fileApi: process.env.VUE_APP_BASE_API + '/easyexcel/importExcel?serviceName=carExcelService'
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
      this.$refs.carinfoAdd.open()
    },
    handleEdit (record) {
      this.$refs.carinfoEdit.open(record.carId)
    },
    handleDetail (record) {
      this.$router.push({ path: '/carmanager/carinfodetail?carId=' + record.carId })
    },
    handleExport () {
      const params = {
        fileName: '车辆档案',
        serviceName: 'carExcelService',
        templateName: '/exp/car.xlsx'
      }
      this.downloading = true
      exportExcelByTemplate(this.queryParam, params).then(res => {
        downloadExcel(res)
      }).catch(err => {
        console.log('exportExcelByTemplate catch ', err)
      }).finally(() => {
        this.downloading = false
      })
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
      downloadTemplate({templateName: '/imp/car.xlsx'}).then(res => {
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
    localization (record) {
      this.$router.push({ path: '/carmanager/carmap/index', query: { carNo: record.carNo + '_' + record.carNoType } })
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
