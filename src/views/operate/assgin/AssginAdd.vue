<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
      <a-card class="card" title="车辆派遣信息" :bordered="false">
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="派车类型"
              >
                <a-select
                  allowClear style="width: 100%"
                  v-decorator="['type', {rules: [{ required: true, message: '请选择派车类型' }]}]"
                >
                  <a-select-option :key="i.value" v-for="i in assginTypeOpts">{{i.name}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="预计进场时间"
              >
                <a-date-picker
                  style="width: 100%"
                  format='YYYY-MM-DD HH:mm'
                  :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
                  placeholder="请选择预计进场时间"
                  v-decorator="['enterDate', {rules: [{ required: true, message: '请选择预计进场时间' }]}]"
                />
              </a-form-item>
            </a-col>
          </a-row>
         <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="起发区域"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onFromAreaChange"
                placeholder="请选择起发区域"
                v-decorator="['fromArea',{rules: [{ required: true, message: '请选择起发区域'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
           <a-col :span="12">
             <a-form-item
               :labelCol="labelCol"
               :wrapperCol="wrapperCol"
               label="目的区域"
             >
               <a-cascader
                 :options="areaTreeData"
                 @change="onToAreaChange"
                 placeholder="请选择目的区域"
                 v-decorator="['toArea',{rules: [{ required: true, message: '请选择目的区域'}]}]">
               </a-cascader>
             </a-form-item>
           </a-col>
         </a-row>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="司机姓名"
              >
                <a-input-search
                  placeholder="请选择司机"
                  readOnly
                  @search="handleDriverSearch"
                  v-decorator="[
                  'driverName',
                  {rules: [{ required: true, message: '请选择司机'}]}]"
                />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="车牌号码"
              >
                <a-input-search
                  placeholder="请选择车辆"
                  readOnly
                  @search="handleCarSearch"
                  v-decorator="[
                  'carNo',
                  {rules: [{ required: true, message: '请选择车辆'}]}]"
                />
              </a-form-item>
            </a-col>
          </a-row>
        <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="合同运费"
              >
                <a-input-number :min="1" style="width: 100%" v-decorator="['contractAmt', {rules: [{ required: true, message: '请输入协议运费' }]}]" />
              </a-form-item>
            </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="备注"
              >
                <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入备注' }]}]" />
              </a-form-item>
            </a-col>
          </a-row>
      </a-card>

      <a-card class="card" title="派遣订单信息" :bordered="false">
        <a-tabs defaultActiveKey="1" @change="tabCallback">
          <a-tab-pane tab="发货订单" key="1">
            <a-table
              bordered
              :columns="goodsColumns"
              :dataSource="goodsData"
              :pagination="false"
              :scroll="{x: 1024}"
              >
              <span slot="serial" slot-scope="text, record, index">
                {{ index + 1 }}
              </span>
              <template v-for="(col, i) in ['waybillNo', 'custName', 'goodsName','loadDate','packageName','loadStyleName','weight','volume','qty','fromProvinceName','fromCityName','fromAreaName','fromAddress','toProvinceName','toCityName','toAreaName','toAddress']" :slot="col" slot-scope="text, record">
                <template>{{ text }}</template>
              </template>
              <template slot="operation" slot-scope="text, record">
                <span>
                  <a-popconfirm title="是否要删除此行？" @confirm="removeGoodsRow(record.key)">
                    <a>删除</a>
                  </a-popconfirm>
                </span>
              </template>
            </a-table>
          </a-tab-pane>
          <a-tab-pane tab="附加费用" key="2">
            <a-table
              bordered
              :columns="attachColumns"
              :dataSource="attachData"
              :pagination="false"
            >
              <span slot="serial" slot-scope="text, record, index">
                {{ index + 1 }}
              </span>
              <template v-for="(col, i) in ['attachAmt', 'descr']" :slot="col" slot-scope="text, record">
                <a-form-item v-if="col === 'attachAmt'">
                  <a-input-number
                    :min="1"
                    :key="col"
                    style="width: 100%"
                    @change="e => handleAttachAmtChange(e, record.key, col)"
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入附加费用'}]}]"
                  />
                </a-form-item>
                <a-form-item
                  v-else>
                  <a-input
                    :key="col"
                    style="width: 100%"
                    @change="e => handleAttachAmtChange(e.target.value, record.key, col)"
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入备注'}]}]"
                  />
                </a-form-item>
              </template>
              <template slot="operation" slot-scope="text, record">
                <span>
                  <a-popconfirm title="是否要删除此行？" @confirm="removeAttachRow(record.key)">
                    <a>删除</a>
                  </a-popconfirm>
                </span>
              </template>
            </a-table>
          </a-tab-pane>
        </a-tabs>
      </a-card>
    </a-form>
    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <driver-select-list ref="driverSelect" @change="handleDriverChange"/>
    <car-select-list ref="carSelect" @change="handleCarChange"/>
  </div>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import { saveShipAssgin } from '@/api/operate/assgin'
import { listShipGoodsOrder } from '@/api/order/order'
import { listAreaTree } from '@/api/basic/area'
import DriverSelectList from "../../components/driver/DriverSelectList";
import CarSelectList from "../../components/car/CarSelectList";

export default {
  name: 'CarAssginAdd',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    CarSelectList,
    DriverSelectList,
    FooterToolBar
  },
  data () {
    return {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 5 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 12 }
      },
      buttonCol: {
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 12, offset: 5 }
        }
      },
      form: this.$form.createForm(this),
      loading: false,
      areaTreeData: [],
      fromProvinceId: '',
      fromCityId: '',
      fromAreaId: '',
      toProvinceId: '',
      toCityId: '',
      toAreaId: '',
      carId: '',
      driverId: '',
      assginTypeOpts: [],
      dictionaryQueryDefine: {
        '0003': 'assginTypeOpts'
      },
      // table
      goodsColumns: [
        {
          title: '序号',
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '运单编号',
          dataIndex: 'waybillNo',
          key: 'waybillNo',
          width: 180,
          fixed: 'left',
          scopedSlots: { customRender: 'waybillNo' }
        },
        {
          title: '客户名称',
          dataIndex: 'corpName',
          key: 'corpName',
          width: 300,
          scopedSlots: { customRender: 'corpName' }
        },
        {
          title: '货物名称',
          dataIndex: 'goodsName',
          key: 'goodsName',
          width: 150,
          scopedSlots: { customRender: 'goodsName' }
        },
        {
          title: '要求装车时间',
          dataIndex: 'loadDate',
          key: 'loadDate',
          width: 150,
          scopedSlots: { customRender: 'loadDate' }
        },
        {
          title: '货物包装',
          dataIndex: 'packageName',
          key: 'packageName',
          width: 150,
          scopedSlots: { customRender: 'packageName' }
        },
        {
          title: '装货方式',
          dataIndex: 'loadStyleName',
          key: 'loadStyleName',
          width: 150,
          scopedSlots: { customRender: 'loadStyleName' }
        },
        {
          title: '重量',
          dataIndex: 'weight',
          key: 'weight',
          width: 100,
          scopedSlots: { customRender: 'weight' }
        },
        {
          title: '体积',
          dataIndex: 'volume',
          key: 'volume',
          width: 100,
          scopedSlots: { customRender: 'volume' }
        },
        {
          title: '数量',
          dataIndex: 'qty',
          key: 'qty',
          width: 100,
          scopedSlots: { customRender: 'qty' }
        },
        {
          title: '起发省',
          dataIndex: 'fromProvinceName',
          key: 'fromProvinceName',
          width: 150,
          scopedSlots: { customRender: 'fromProvinceName' }
        },
        {
          title: '起发市',
          dataIndex: 'fromCityName',
          key: 'fromCityName',
          width: 150,
          scopedSlots: { customRender: 'fromCityName' }
        },
        {
          title: '起发区',
          dataIndex: 'fromAreaName',
          key: 'fromAreaName',
          width: 150,
          scopedSlots: { customRender: 'fromAreaName' }
        },
        {
          title: '提货地址',
          dataIndex: 'fromAddress',
          key: 'fromAddress',
          width: 200,
          scopedSlots: { customRender: 'fromAddress' }
        },
        {
          title: '目的省',
          dataIndex: 'toProvinceName',
          key: 'toProvinceName',
          width: 150,
          scopedSlots: { customRender: 'toProvinceName' }
        },
        {
          title: '目的市',
          dataIndex: 'toCityName',
          key: 'toCityName',
          width: 150,
          scopedSlots: { customRender: 'toCityName' }
        },
        {
          title: '目的区',
          dataIndex: 'toAreaName',
          key: 'toAreaName',
          width: 150,
          scopedSlots: { customRender: 'toAreaName' }
        },
        {
          title: '卸货地址',
          dataIndex: 'toAddress',
          key: 'toAddress',
          width: 200,
          scopedSlots: { customRender: 'toAddress' }
        },
        {
          title: '操作',
          key: 'action',
          fixed: 'right',
          width: 100,
          scopedSlots: { customRender: 'operation' }
        }
      ],
      goodsData: [],
      attachColumns: [
        {
          title: '序号',
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '附加费用',
          dataIndex: 'attachAmt',
          key: 'attachAmt',
          scopedSlots: { customRender: 'attachAmt' }
        },
        {
          title: '备注',
          dataIndex: 'descr',
          key: 'descr',
          scopedSlots: { customRender: 'descr' }
        },
        {
          title: '操作',
          key: 'action',
          fixed: 'right',
          width: 100,
          scopedSlots: { customRender: 'operation' }
        }
      ],
      attachData: []
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadBasicData()
    })
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    handleCarSearch() {
      this.$refs.carSelect.open()
    },
    handleCarChange(selectedRows) {
      this.carId = selectedRows[0].carId
      const { form } = this
      form.setFieldsValue({carNo: selectedRows[0].carNo})
    },
    handleDriverSearch() {
      this.$refs.driverSelect.open()
    },
    handleDriverChange(selectedRows) {
      this.driverId = selectedRows[0].driverId
      this.carId = selectedRows[0].carId
      const { form } = this
      form.setFieldsValue({driverName: selectedRows[0].driverName})
      form.setFieldsValue({carNo: selectedRows[0].carNo})
    },
    tabCallback (key) {
    },
    addAttach () {
      this.attachData.push({
        key: new Date().getTime().toString(),
        attachAmt: ''
      })
    },
    removeAttachRow (key) {
      const newData = this.attachData.filter(item => item.key !== key)
      this.attachData = newData
    },
    handleAttachAmtChange (value, key, column) {
      const newData = [...this.attachData]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.attachData = newData
      }
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.fromProvinceId = this.fromProvinceId
          values.fromCityId = this.fromCityId
          values.fromAreaId = this.fromAreaId
          values.toProvinceId = this.toProvinceId
          values.toCityId = this.toCityId
          values.toAreaId = this.toAreaId
          values.driverId = this.driverId
          values.carId = this.carId
          values.assginGS = this.goodsData
          values.attachs = this.attachData
         /* saveShipAssgin(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车辆派遣保存成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('saveShipAssgin catch ', err)
          })*/
        }
      })
    },
    loadBasicData (){
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })

      const goodsOrderIds = this.$route.query.goodsOrderIds.split(',')
      /*listShipGoodsOrder({goodsOrderIds: goodsOrderIds}).then(res => {
        let goodsData = res.data
        goodsData.map(item => {
          item.key = item.goodsOrderId
        })
        this.goodsData = goodsData
      }).catch(err => {
        console.log('listShipGoodsOrder catch ', err)
      })*/
    },
    onFromAreaChange(value) {
      value.forEach((val, index) => {
        if (0 === index) {
          this.fromProvinceId = val
        } else if (1 === index) {
          this.fromCityId = val
        } else {
          this.fromAreaId = val
        }
      })
    },
    onToAreaChange(value) {
      value.forEach((val, index) => {
        if (0 === index) {
          this.toProvinceId = val
        } else if (1 === index) {
          this.toCityId = val
        } else {
          this.toAreaId = val
        }
      })
    }
  }
}
</script>
