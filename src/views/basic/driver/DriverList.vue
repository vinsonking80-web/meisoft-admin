<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="6" :sm="20">
              <a-form-item label="司机姓名">
                <a-input v-model="queryParam.driverName" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="6" :sm="20">
              <a-form-item label="手机号码">
                <a-input v-model="queryParam.mobile" placeholder=""/>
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
        rowKey="driverId"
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

    <DriverAdd ref="driverAdd" @handleOk="$refs.table.refresh(true)"/>
    <DriverEdit ref="driverEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>

</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import {mapGetters} from 'vuex'
import { listDriverPage, deleteDriverById } from '@/api/basic/driver'
import Upload from "@/views/components/upload/Upload"
import { downloadExcel } from '@/utils/download'
import { downloadTemplate, exportExcelByTemplate } from '@/api/easyexcel/excel'
import DriverAdd from "./DriverAdd";
import DriverEdit from "./DriverEdit";

export default {
  name: 'DriverList',
  components: {
    DriverEdit,
    DriverAdd,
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
          title: '司机姓名',
          width: 120,
          fixed: 'left',
          sorter: true,
          dataIndex: 'driverName'
        },
        {
          title: '手机号码',
          width: 130,
          fixed: 'left',
          sorter: true,
          dataIndex: 'mobile'
        },
        {
          title: '身份证号',
          width: 200,
          fixed: 'left',
          sorter: true,
          dataIndex: 'identitylicenseNo'
        },
        {
          title: '所属城市',
          width: 110,
          sorter: true,
          dataIndex: 'cityName'
        },
        {
          title: '详细地址',
          width: 300,
          sorter: true,
          dataIndex: 'address'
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
        return listDriverPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listDriverPage catch ', err)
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
      fileApi: process.env.VUE_APP_BASE_API + '/easyexcel/importExcel?serviceName=driverExcelService'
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
      this.$refs.driverAdd.open()
    },
    handleEdit (record) {
      this.$refs.driverEdit.open(record.driverId)
    },
    handleDelete (record) {
      deleteDriverById(record.driverId).then(res => {
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteDriverById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    handleExport () {
      const params = {
        fileName: '司机档案',
        serviceName: 'driverExcelService',
        templateName: '/exp/driver.xlsx'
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
      downloadTemplate({templateName: '/imp/driver.xlsx'}).then(res => {
        downloadExcel(res)
      }).catch(err => {
        console.log('downloadTemplate catch ', err)
      }).finally(() => {
        this.downloading = false
      })
    },
    handleUploaded(fileList) {
      this.$refs.table.refresh(true);
    }
  }
}
</script>
