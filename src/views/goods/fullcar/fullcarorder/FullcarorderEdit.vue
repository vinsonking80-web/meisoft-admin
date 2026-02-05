<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
      <a-card class="card" title="货物信息" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="抢单截止时间"
            >
              <a-date-picker
                style="width: 100%"
                format='YYYY-MM-DD HH:mm'
                :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
                placeholder="请选择抢单截止时间"
                v-decorator="['stopDate', {rules: [{ required: true, message: '请选择抢单截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="客户名称"
            >
              <a-input-search
                placeholder="请选择客户"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                    'custName',
                    {rules: [{ required: true, message: '请选择客户'}]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="线路"
            >
              <a-select v-decorator="['roadrateId', {rules: [{ required: false, message: '请选择线路' }]}]" placeholder="请选择线路" @change="selectRoadrate">
                <a-select-option v-for="roadRate in roadRates" :key="roadRate.roadrateId">{{roadRate.fromCityName + '-' + roadRate.toCityName + '(' + roadRate.unitName + ')'}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="起发城市"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onFromAreaChange"
                placeholder="请选择起发城市"
                v-decorator="['fromArea',{rules: [{ required: true, message: '请选择起发城市'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="目的城市"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onToAreaChange"
                placeholder="请选择目的城市"
                v-decorator="['toArea',{rules: [{ required: true, message: '请选择目的城市'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
        </a-row>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="要求装车时间"
              >
                <a-date-picker
                  style="width: 100%"
                  format='YYYY-MM-DD HH:mm'
                  :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
                  placeholder="请选择装车时间"
                  v-decorator="['loadDate', {rules: [{ required: true, message: '请选择装车时间' }]}]"
                />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="要求卸车时间"
              >
                <a-date-picker
                  style="width: 100%"
                  format='YYYY-MM-DD HH:mm'
                  :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
                  placeholder="请选择卸车时间"
                  v-decorator="['unloadDate', {rules: [{ required: true, message: '请选择卸车时间' }]}]"
                />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="货物名称"
              >
                <a-select v-decorator="['goodsId', {rules: [{ required: true, message: '请选择货物名称' }]}]" placeholder="请选择货物名称">
                  <a-select-option v-for="goods in goodss" :key="goods.goodsId">{{goods.goodsName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="重量(吨)"
              >
                <a-input-number
                  style="width: 100%"
                  placeholder="请输入重量"
                  v-decorator="[
                'weight',
                {rules: [{ required: true, message: '请输入重量'}]}
              ]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="体积(方)"
              >
                <a-input-number
                  style="width: 100%"
                  placeholder="请输入体积"
                  v-decorator="[
                'volume',
                {rules: [{ required: true, message: '请输入体积'}]}
              ]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="数量"
              >
                <a-input-number
                  style="width: 100%"
                  :precision="0"
                  :step="1"
                  placeholder="请输入数量"
                  v-decorator="[
                'qty',
                {rules: [{ required: false, message: '请输入数量'}]}
              ]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="货物包装"
              >
                <a-select v-decorator="['packageId', {rules: [{ required: true, message: '请选择货物包装' }]}]" placeholder="请选择货物包装">
                  <a-select-option v-for="pack in packages" :key="pack.packageId">{{pack.packageName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="需求车型"
              >
                <a-select mode='multiple' v-decorator="['carTypeId', {rules: [{ required: true, message: '请选择需求车型' }]}]" placeholder="请选择需求车型">
                  <a-select-option v-for="carType in carTypes" :key="carType.typeId">{{carType.typeName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="需求车长"
              >
                <a-select mode='multiple' v-decorator="['carLengthId', {rules: [{ required: true, message: '请选择需求车长' }]}]" placeholder="请选择需求车长">
                  <a-select-option v-for="carLength in carLengths" :key="carLength.lengthId">{{carLength.lengthName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="装货方式"
              >
                <a-select v-decorator="['loadStyleId', {rules: [{ required: true, message: '请选择装货方式' }]}]" placeholder="请选择装货方式">
                  <a-select-option v-for="loadStyle in loadStyles" :key="loadStyle.loadstyleId">{{loadStyle.loadstyleName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="订单类型"
              >
                <a-select v-decorator="['ordertypeId', {rules: [{ required: true, message: '请选择订单类型' }]}]" placeholder="请选择订单类型">
                  <a-select-option v-for="ordertype in ordertypes" :key="ordertype.ordertypeId">{{ordertype.ordertypeName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="结算方式"
              >
                <a-select v-decorator="['payStyleId', {rules: [{ required: true, message: '请选择结算方式' }]}]" placeholder="请选择结算方式">
                  <a-select-option v-for="payStyle in payStyles" :key="payStyle.paystyleId">{{payStyle.paystyleName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>
        <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="抢单方式"
              >
                <a-select v-decorator="['getorder', {rules: [{ required: true, message: '请选择抢单方式' }]}]" placeholder="请选择抢单方式" @change="onGetorderChange">
                  <a-select-option value="1">竞价</a-select-option>
                  <a-select-option value="2">抢单</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
            <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="标准价格"
            >
              <a-input-number
                style="width: 100%"
                :disabled="!isStaning"
                v-decorator="[
                'staningPrice',
                {rules: [{ required: isStaning, message: '请输入标准价格'}]}
              ]" />
            </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="抢单价格"
              >
                <a-input-number
                  style="width: 100%"
                  :disabled="isStaning"
                  v-decorator="[
                'biddingPrice',
                {rules: [{ required: !isStaning, message: '请输入运费报价'}]}
              ]" />
              </a-form-item>
            </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="诚意金"
              >
                <a-input-number
                  style="width: 100%"
                  v-decorator="[
                'sinceritygoldAmt',
                {rules: [{ required: false, message: '请输入诚意金'}]}
              ]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="代收货款"
              >
                <a-input-number
                  style="width: 100%"
                  v-decorator="[
                'helpAmt',
                {rules: [{ required: false, message: '请输入代收货款'}]}
              ]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="24">
              <a-form-item
                label="备注"
              >
                <a-textarea rows="5" v-decorator="['descr', {rules: [{ required: false, message: '请输入备注' }]}]" />
              </a-form-item>
            </a-col>
          </a-row>
      </a-card>
      <a-card class="card" title="装货地址" :bordered="false">
        <a-table
          :columns="fromColumns"
          :dataSource="fromData"
          :pagination="false"
        >
          <template v-for="(col, i) in ['area', 'fromAddress', 'fromRexman', 'fromMobile']" :slot="col" slot-scope="text, record">
            <a-form-item v-if="col === 'area'">
              <a-cascader
                :key="col"
                :options="areaTreeData"
                placeholder="请选择地区"
                style="margin: -5px 0"
                @change="e => handleFromAreaChange(e, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请选择地区'}],initialValue: [record.fromProvinceId, record.fromCityId, record.fromAreaId]}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'fromAddress'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleFromAreaChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入装货详细地址'}],initialValue: record.fromAddress}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'fromRexman'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleFromRexmanChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入装货联系人'}],initialValue: record.fromRexman}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'fromMobile'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleFromRexmanChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入装货联系人电话'}],initialValue: record.fromMobile}]"
              />
            </a-form-item>
          </template>
          <template slot="operation" slot-scope="text, record">
              <span>
                  <a @click="handleFromRexmanSearch(record.key)">选择联系人</a>
                  <a-divider type="vertical"/>
                  <a-popconfirm title="是否要删除此行？" @confirm="removeFromArea(record.key)">
                    <a>删除</a>
                  </a-popconfirm>
                </span>
          </template>
        </a-table>
        <a-button style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addFromArea">新增装货地址</a-button>
      </a-card>
      <a-card class="card" title="卸货地址" :bordered="false">
        <a-table
          :columns="toColumns"
          :dataSource="toData"
          :pagination="false"
        >
          <template v-for="(col, i) in ['area', 'toAddress', 'toRexman', 'toMobile']" :slot="col" slot-scope="text, record">
            <a-form-item v-if="col === 'area'">
              <a-cascader
                :key="col"
                :options="areaTreeData"
                placeholder="请选择地区"
                style="margin: -5px 0"
                @change="e => handleToAreaChange(e, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请选择地区'}],initialValue: [record.toProvinceId, record.toCityId, record.toAreaId]}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'toAddress'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleToAreaChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入卸货详细地址'}],initialValue: record.toAddress}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'toRexman'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleToRexmanChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入卸货联系人'}],initialValue: record.toRexman}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'toMobile'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleToRexmanChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入卸货联系人电话'}],initialValue: record.toMobile}]"
              />
            </a-form-item>
          </template>
          <template slot="operation" slot-scope="text, record">
              <span>
                  <a @click="handleToRexmanSearch(record.key)">选择联系人</a>
                  <a-divider type="vertical"/>
                  <a-popconfirm title="是否要删除此行？" @confirm="removeToArea(record.key)">
                    <a>删除</a>
                  </a-popconfirm>
                </span>
          </template>
        </a-table>
        <a-button style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addToArea">新增卸货地址</a-button>
      </a-card>
    </a-form>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading" v-if="status.type === goodsSourceStatusEnum.wait_check.type">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <corp-select-list ref="corpSelect" @change="handleCorpChange"/>
    <from-address-select-list ref="fromAddressSelect" @change="handleFromRexmanSearchChange"/>
    <to-address-select-list ref="toAddressSelect" @change="handleToRexmanSearchChange"/>
  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { mapGetters } from 'vuex'
import { updateShipGoodsSource, getShipGoodsHostById } from '@/api/source/graborder'
import { listAreaTree } from '@/api/basic/area'
import { listGoodsAll } from '@/api/basic/goods'
import { listPackageAll } from '@/api/basic/package'
import { listCarTypeAll } from '@/api/basic/cartype'
import { listCarLengthAll } from '@/api/basic/carlength'
import { listLoadStyleAll } from '@/api/basic/loadstyle'
import { listPayStyleAll } from '@/api/basic/paystyle'
import { listOrdertypeAll } from '@/api/basic/ordertype'
import { listRoadrate, getRoadrateById } from '@/api/basic/roadrate'
import CorpSelectList from "@/views/components/corp/CorpSelectList"
import FromAddressSelectList from "@/views/components/fromaddress/FromAddressSelectList"
import ToAddressSelectList from "@/views/components/toaddress/ToAddressSelectList"

export default {
  name: 'FullcarorderEdit',
  mixins: [mixin, mixinDevice],
  components: {
    ToAddressSelectList,
    FromAddressSelectList,
    CorpSelectList,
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
      version: '',
      goodsSourceId: '',
      areaTreeData: [],
      fromProvinceId: '',
      fromCityId: '',
      fromAreaId: '',
      toProvinceId: '',
      toCityId: '',
      toAreaId: '',
      custId: '',
      goodss: [],
      packages: [],
      carTypes: [],
      carLengths: [],
      loadStyles: [],
      payStyles: [],
      ordertypes: [],
      status: {},
      roadRates: [],
      isStaning: true,
      fromColumns: [
        {
          title: '装货地',
          dataIndex: 'area',
          key: 'area',
          width: '30%',
          scopedSlots: { customRender: 'area' }
        },
        {
          title: '装货详细地址',
          dataIndex: 'fromAddress',
          key: 'fromAddress',
          width: '30%',
          scopedSlots: { customRender: 'fromAddress' }
        },
        {
          title: '装货地址联系人',
          dataIndex: 'fromRexman',
          key: 'fromRexman',
          width: '10%',
          scopedSlots: { customRender: 'fromRexman' }
        },
        {
          title: '装货地址联系人电话',
          dataIndex: 'fromMobile',
          key: 'fromMobile',
          width: '15%',
          scopedSlots: { customRender: 'fromMobile' }
        },
        {
          title: '操作',
          key: 'action',
          scopedSlots: { customRender: 'operation' }
        }
      ],
      fromData: [],
      toColumns: [
        {
          title: '卸货地',
          dataIndex: 'area',
          key: 'area',
          width: '30%',
          scopedSlots: { customRender: 'area' }
        },
        {
          title: '卸货详细地址',
          dataIndex: 'toAddress',
          key: 'toAddress',
          width: '30%',
          scopedSlots: { customRender: 'toAddress' }
        },
        {
          title: '卸货地址联系人',
          dataIndex: 'toRexman',
          key: 'toRexman',
          width: '10%',
          scopedSlots: { customRender: 'toRexman' }
        },
        {
          title: '卸货地址联系人电话',
          dataIndex: 'toMobile',
          key: 'toMobile',
          width: '15%',
          scopedSlots: { customRender: 'toMobile' }
        },
        {
          title: '操作',
          key: 'action',
          scopedSlots: { customRender: 'operation' }
        }
      ],
      toData: [],
      fromRowKey: null,
      toRowKey: null
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadEditInfo()
    })
  },
  computed: {
    ...mapGetters(['goodsSourceStatusEnum', 'goodsSourceMethodEnum'])
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    onGetorderChange (val) {
      const { form } = this
      if(val === '1') {
        this.isStaning = true
        form.setFieldsValue({
          biddingPrice: 0
        })
      } else {
        this.isStaning = false
        form.setFieldsValue({
          staningPrice: 0
        })
      }
    },
    addFromArea () {
      this.fromData.push({
        key: new Date().getTime().toString(),
        area: '',
        fromAddress: ''
      })
    },
    removeFromArea (key) {
      const newData = this.fromData.filter(item => item.key !== key)
      this.fromData = newData
    },
    handleFromAreaChange (value, key, column) {
      const newData = [...this.fromData]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.fromData = newData
      }
      this.fromData.map(item => {
        if (item.area) {
          item.fromProvinceId = item.area[0]
          item.fromCityId = item.area[1]
          item.fromAreaId = item.area[2]
        }
      })
    },
    handleFromRexmanChange (value, key, column) {
      const newData = [...this.fromData]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.fromData = newData
      }
    },
    addToArea () {
      this.toData.push({
        key: new Date().getTime().toString(),
        area: '',
        toAddress: ''
      })
    },
    removeToArea (key) {
      const newData = this.toData.filter(item => item.key !== key)
      this.toData = newData
    },
    handleToAreaChange (value, key, column) {
      const newData = [...this.toData]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.toData = newData
      }
      this.toData.map(item => {
        if (item.area) {
          item.toProvinceId = item.area[0]
          item.toCityId = item.area[1]
          item.toAreaId = item.area[2]
        }
      })
    },
    handleToRexmanChange (value, key, column) {
      const newData = [...this.toData]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.toData = newData
      }
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.fromCitys = this.fromData
          values.toCitys = this.toData

          values.fromProvinceId=this.fromProvinceId
          values.fromCityId=this.fromCityId
          values.fromAreaId=this.fromAreaId
          values.toProvinceId=this.toProvinceId
          values.toCityId=this.toCityId
          values.toAreaId=this.toAreaId

          values.custId = this.custId
          values.goodsSourceId = this.goodsSourceId
          values.version = this.version

          if(values.carTypeId) {
            let carTypes = []
            values.carTypeId.map(item => {
              carTypes.push({carTypeId: item})
            })
            values.carTypes = carTypes
          }

          if(values.carLengthId) {
            let carLengths = []
            values.carLengthId.map(item => {
              carLengths.push({carLengthId: item})
            })
            values.carLengths = carLengths
          }
          values.stopDate = values.stopDate.format('YYYY-MM-DD HH:mm')
          values.loadDate = values.loadDate.format('YYYY-MM-DD HH:mm')
          values.unloadDate = values.unloadDate.format('YYYY-MM-DD HH:mm')
          updateShipGoodsSource(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `发布货源修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateShipGoodsSource catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getShipGoodsHostById(this.$route.query.goodsSourceId).then(res =>{
        const formData = pick(res.data, ['goodsId', 'weight', 'volume', 'qty', 'packageId', 'loadStyleId','ordertypeId', 'payStyleId','getorder','staningPrice','biddingPrice', 'helpAmt', 'sinceritygoldAmt','custName','descr', 'roadrateId'])
        formData.stopDate = new moment(res.data.stopDate)
        formData.loadDate = new moment(res.data.loadDate)
        formData.unloadDate = new moment(res.data.unloadDate)
        formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
        formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]

        let carTypes = []
        res.data.carTypes.map(item => {
          carTypes.push(item.carTypeId)
        })
        formData.carTypeId = carTypes

        let carLengths = []
        res.data.carLengths.map(item => {
          carLengths.push(item.carLengthId)
        })
        formData.carLengthId = carLengths

        form.setFieldsValue(formData)
        if (res.data.getorder === '1') {
          this.isStaning = true
        } else {
          this.isStaning = false
        }
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId
        this.custId = res.data.custId
        this.goodsSourceId = res.data.goodsSourceId
        this.status = res.data.status
        this.version = res.data.version
        let fromCitys = res.data.fromCitys
        fromCitys.map(item => {
          item.key = item.fromId
        })
        this.fromData = fromCitys
        let toCitys = res.data.toCitys
        toCitys.map(item => {
          item.key = item.toId
        })
        this.toData = toCitys
        this.loadBasicData()
        this.loadRoadrate()
      }).catch(err => {
        console.log('getShipGoodsHostById catch ', err)
      })
    },
    handleFromRexmanSearch(fromRowKey) {
      this.fromRowKey = fromRowKey
      this.$refs.fromAddressSelect.open()
    },
    handleFromRexmanSearchChange(selectedRows) {
      if(this.fromRowKey) {
        let fromRexman = selectedRows[0].deliverName
        let fromMobile = selectedRows[0].mobile
        let fromAddress = selectedRows[0].address
        let fromArea = [selectedRows[0].provinceId, selectedRows[0].cityId, selectedRows[0].areaId]
        const { form } = this
        let values = {}
        values[this.fromRowKey + 'fromRexman'] = fromRexman
        values[this.fromRowKey + 'fromMobile'] = fromMobile
        values[this.fromRowKey + 'fromAddress'] = fromAddress
        values[this.fromRowKey + 'area'] = fromArea
        form.setFieldsValue(values)

        const newData = [...this.fromData]
        const target = newData.filter(item => this.fromRowKey === item.key)[0]
        if (target) {
          target['fromProvinceId'] = selectedRows[0].provinceId
          target['fromCityId'] = selectedRows[0].cityId
          target['fromAreaId'] = selectedRows[0].areaId
          target['fromAddress'] = fromAddress
          target['fromRexman'] = fromRexman
          target['fromMobile'] = fromMobile
          this.fromData = newData
        }
      }
    },
    handleToRexmanSearch(toRowKey) {
      this.toRowKey = toRowKey
      this.$refs.toAddressSelect.open()
    },
    handleToRexmanSearchChange(selectedRows) {
      if(this.toRowKey) {
        let toRexman = selectedRows[0].shippingName
        let toMobile = selectedRows[0].mobile
        let toAddress = selectedRows[0].address
        let toArea = [selectedRows[0].provinceId, selectedRows[0].cityId, selectedRows[0].areaId]
        const { form } = this
        let values = {}
        values[this.toRowKey + 'toRexman'] = toRexman
        values[this.toRowKey + 'toMobile'] = toMobile
        values[this.toRowKey + 'toAddress'] = toAddress
        values[this.toRowKey + 'area'] = toArea
        form.setFieldsValue(values)

        const newData = [...this.toData]
        const target = newData.filter(item => this.toRowKey === item.key)[0]
        if (target) {
          target['toProvinceId'] = selectedRows[0].provinceId
          target['toCityId'] = selectedRows[0].cityId
          target['toAreaId'] = selectedRows[0].areaId
          target['toAddress'] = toAddress
          target['toRexman'] = toRexman
          target['toMobile'] = toMobile
          this.toData = newData
        }
      }
    },
    handleCorpSearch() {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.custId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({custName: selectedRows[0].corpName})
    },
    loadRoadrate () {
      this.roadRates = []
      listRoadrate({custId: this.custId}).then(res => {
        this.roadRates = res.data
      }).catch(err => {
        console.log('listRoadrate catch ', err)
      })
    },
    selectRoadrate (value) {
      const { form } = this
      getRoadrateById({roadrateId: value}).then(res => {
        form.setFieldsValue({
          fromArea: [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId],
          toArea: [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
        })
        this.fromProvinceId=res.data.fromProvinceId
        this.fromCityId=res.data.fromCityId
        this.fromAreaId=res.data.fromAreaId
        this.toProvinceId=res.data.toProvinceId
        this.toCityId=res.data.toCityId
        this.toAreaId=res.data.toAreaId
      }).catch(err => {
        console.log('getRoadrateById catch ', err)
      })
    },
    loadBasicData () {
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })

      listGoodsAll().then(res => {
        this.goodss = res.data
      }).catch(err => {
        console.log('listGoodsAll catch ', err)
      })

      listPackageAll().then(res => {
        this.packages = res.data
      }).catch(err => {
        console.log('listPackageAll catch ', err)
      })

      listCarTypeAll().then(res => {
        this.carTypes = res.data
      }).catch(err => {
        console.log('listCarTypeAll catch ', err)
      })

      listCarLengthAll().then(res => {
        this.carLengths = res.data
      }).catch(err => {
        console.log('listCarLengthAll catch ', err)
      })

      listLoadStyleAll().then(res => {
        this.loadStyles = res.data
      }).catch(err => {
        console.log('listLoadStyleAll catch ', err)
      })
      listOrdertypeAll().then(res => {
        this.ordertypes = res.data
      }).catch(err => {
        console.log('listOrdertypeAll catch ', err)
      })
      listPayStyleAll().then(res => {
        this.payStyles = res.data
      }).catch(err => {
        console.log('listPayStyleAll catch ', err)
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
