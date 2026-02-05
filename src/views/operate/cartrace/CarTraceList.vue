<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="合同编号">
                <a-input v-model="queryParam.contractNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="车牌号码">
                <a-input v-model="queryParam.carNo" placeholder=""/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="制单日期">
                <a-range-picker
                  style="width: 100%"
                  v-model="queryParam.rangeDate"
                  format="YYYY-MM-DD"
                />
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
        <a-button type="primary" icon="download" :loading='downloading' @click="handleExport">导出</a-button>
      </div>
      <s-table
        ref="table"
        size="small"
        rowKey="assignId"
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
            <a @click="handleEdit(record)">跟踪登记</a>
            <a-divider type="vertical" />
            <a @click.prevent.stop="trackDetail(record)">行驶轨迹</a>
          </template>
        </span>
      </s-table>
    </a-card>


    <a-drawer
      width='100%'
      class="pro-drawer"
      :visible="visible"
      closable
      destroyOnClose
      @close='visible = false'
    >
      <div slot='title'>
        <span>车辆轨迹</span>
        <span style='color: #999999;margin-left: 80px;'>车牌号码：{{ this.curUser.carNo || '--' }}</span>
      </div>
      <a-form layout='inline' style='margin-bottom: 20px;'>
        <a-form-item label="定位时间">
          <a-range-picker
            format='YYYY-MM-DD HH:mm:ss'
            :show-time="{defaultValue: [moment('00:00:00', 'HH:mm:ss'), moment('23:59:59', 'HH:mm:ss')]}"
            :allowClear='false'
            inputReadOnly
            :disabled-date="disabledDate"
            v-model='tracksQueryParam.rangeDate'
          />
        </a-form-item>
        <a-form-item class="fr">
          <div class="pro-button-group">
            <a-button type="primary" html-type="submit" @click="trackSearch">查询</a-button>
            <a-button @click="trackSearchRest">重置</a-button>
          </div>
        </a-form-item>
      </a-form>
      <!--轨迹-->
      <a-spin :spinning='positionDetailLoading'>
        <car-trace-polyline class='map-container' :polylineArr='polylineArr' />
      </a-spin>
    </a-drawer>
  </div>
</template>

<script>
import store from '@/store'
import { STable } from '@/components'
import { listTraceShipAssginPage } from '@/api/operate/assgin'
import { listRouterPath } from '@/api/operate/sinoiov'
import CarTracePolyline from '@/views/operate/cartrace/modules/CarTracePolyline'
import moment from 'moment'

export default {
  name: 'CarAppearanceList',
  components: {
    STable,
    CarTracePolyline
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
          title: '合同编号',
          width: 200,
          fixed: 'left',
          dataIndex: 'assignId'
        },
        {
          title: '车牌号码',
          width: 100,
          fixed: 'left',
          dataIndex: 'carNo'
        },
        {
          title: '司机姓名',
          width: 100,
          fixed: 'left',
          dataIndex: 'driverName'
        },
        {
          title: '起发市',
          width: 100,
          dataIndex: 'fromCityName'
        },
        {
          title: '目的市',
          width: 100,
          dataIndex: 'toCityName'
        },
        {
          title: '合同运费',
          width: 100,
          dataIndex: 'contractAmt'
        },
        {
          title: '附加费用',
          width: 100,
          dataIndex: 'attachAmt'
        },
        {
          title: '备注',
          width: 300,
          dataIndex: 'descr'
        },
        {
          title: '创建时间',
          width: 170,
          dataIndex: 'createTime',
          sorter: true
        },
        {
          title: '更新时间',
          width: 170,
          dataIndex: 'lastUpdateTime',
          sorter: true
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
        return listTraceShipAssginPage(params)
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listTraceShipAssginPage catch ', err)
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
      visible: false,
      curUser: {},
      tracksQueryParam: {},
      // 当前人员轨迹
      polylineArr: [],
      positionDetailLoading: false,
    }
  },
  created () {
    //初始化组件获取查询缓存
    if(store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  methods: {
    moment,
    handleEdit (record) {
      this.$router.push({ path: '/transorder/cartraceedit?assignId=' + record.assignId })
    },
    handleExport () {

    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    disabledDate(current) {
      return current && current > moment().add(-1, 'day')
    },
    // 查看轨迹详情
    trackDetail(data) {
      this.curUser = data
      this.visible = true
      this.tracksQueryParam = {
        rangeDate: [moment('00:00:00', 'HH:mm:ss').add(-1, 'day'), moment('23:59:59', 'HH:mm:ss').add(-1, 'day')]
      };
      this.$nextTick(()=> {
        this.trackSearch();
      })
    },
    // 轨迹搜索
    trackSearch () {
      let params = { ...this.tracksQueryParam, vclN: this.curUser.carNo, vco: '2' }
      if (!params.rangeDate) {
        this.$message.warning('请选择查询日期')
        return
      }
      params.qryBtm = params.rangeDate[0].format('YYYY-MM-DD HH:mm:ss');
      params.qryEtm = params.rangeDate[1].format('YYYY-MM-DD HH:mm:ss');
      delete params.rangeDate;
      this.positionDetailLoading = true
      listRouterPath(params).then(res => {
        // 当天没有轨迹
        if (!res.data) {
          this.$message.warning('当天未查询到轨迹数据')
          return
        }
        this.polylineArr = res.data.map(i => ({
          lnglat: [i.lon, i.lat], ...i
        }))
      }).finally(() => {
        this.positionDetailLoading = false
      })
    },
    // 重置查询
    trackSearchRest() {
      this.tracksQueryParam = {
        rangeDate: [moment('00:00:00', 'HH:mm:ss').add(-1, 'day'), moment('23:59:59', 'HH:mm:ss').add(-1, 'day')]
      }
      this.trackSearch()
    },
  }
}
</script>
<style scoped lang='less'>

  .map-container {
    height: calc(100vh - 55px - 48px - 60px);
  }

</style>
