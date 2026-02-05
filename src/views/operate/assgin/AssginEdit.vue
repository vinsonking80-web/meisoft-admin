<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
      <a-card class="card" title="车辆信息" :bordered="false">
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
        </a-row>
      </a-card>
      <a-card class="card" title="结算信息" :bordered="false">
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
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="现付金额"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['cashAmt', {rules: [{ required: false, message: '请输入现付金额' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="油卡充值"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['oilAmt', {rules: [{ required: false, message: '请输入油卡充值' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="到付金额"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['arriveAmt', {rules: [{ required: false, message: '请输入到付金额' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="回付金额"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['comeAmt', {rules: [{ required: false, message: '请输入回付金额' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>
      <a-card class="card" :bordered="false">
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
            <<a-button style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addGoods">选择发货订单</a-button>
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
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入附加费用'}], initialValue: text}]"
                  />
                </a-form-item>
                <a-form-item
                  v-else>
                  <a-input
                    :key="col"
                    style="width: 100%"
                    @change="e => handleAttachAmtChange(e.target.value, record.key, col)"
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入备注'}], initialValue: text}]"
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
      <a-button type="primary" @click="handleSubmit" :loading="loading" v-if="status.type === assginStatusEnum.not_scene.type">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <car-select-list ref="carSelect" @change="handleCarChange"/>
    <driver-select-list ref="driverSelect" @change="handleDriverChange"/>

    <goods-select-list ref="goodsSelect" @change="handleGoodsChange" :type="'checkbox'"/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import moment from 'moment'
import { mapGetters } from 'vuex'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import { updateAssgin, getAssginById } from '@/api/operate/assgin'
import { listAreaTree } from '@/api/basic/area'
import CarSelectList from "../../components/car/CarSelectList";
import DriverSelectList from "../../components/driver/DriverSelectList";
import GoodsSelectList from "../../components/goods/GoodsSelectList";

export default {
  name: 'CarAssginEdit',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    GoodsSelectList,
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
      driverId: '',
      carId: '',
      status: {},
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
    this.loadEditInfo()
  },
  computed: {
    ...mapGetters(['assginStatusEnum'])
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
    addGoods () {
      this.$refs.goodsSelect.open()
    },
    addAttach () {
      this.attachData.push({
        key: new Date().getTime().toString(),
        attachAmt: ''
      })
    },
    removeGoodsRow (key) {
      const newData = this.goodsData.filter(item => item.key !== key)
      this.goodsData = newData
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
    handleGoodsChange(selectedRows) {
      selectedRows.map(item => {
        item.key = item.goodsOrderId
      })
      const unionAll = this.goodsData.concat(selectedRows)
      let obj = {};
      let newData = unionAll.reduce((cur,next) => {
        obj[next.goodsOrderId] ? "" : obj[next.goodsOrderId] = true && cur.push(next);
        return cur;
      },[])
      this.goodsData = newData
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const did = {
            fromProvinceId: this.fromProvinceId,
            fromCityId: this.fromCityId,
            fromAreaId: this.fromAreaId,
            toProvinceId: this.toProvinceId,
            toCityId: this.toCityId,
            toAreaId: this.toAreaId
          }
          values.assignId = this.assignId
          values.carId = this.carId
          values.driverId = this.driverId
          values.assginGS = this.goodsData
          values.attachs = this.attachData

          const dictJson = Object.assign(did, values);
          updateAssgin(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车辆派遣修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateAssgin catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getAssginById(this.$route.query.assignId).then(res => {
        const formData = pick(res.data, ['type','enterTime','contractNo','carNo','driverName',   'contractAmt',  'descr'])
        formData.enterDate = new moment(res.data.enterDate)
        formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
        formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
        form.setFieldsValue(formData)
        this.assignId = res.data.assignId
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId
        this.carId = res.data.carId
        this.driverId = res.data.driverId
        this.status = res.data.status
        let attachs = res.data.attachs
        attachs.map(item => {
          item.key = item.attachId
        })
        this.attachData = attachs
        let assginGS = res.data.assginGS
        assginGS.map(item => {
          item.key = item.assigngId
        })
        this.goodsData = assginGS

        this.loadBasicData()
      }).catch(err => {
        console.log('getAssginById catch ', err)
      })
    },
    loadBasicData () {
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })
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