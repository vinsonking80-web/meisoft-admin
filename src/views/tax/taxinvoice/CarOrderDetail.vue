<template>
  <div>
    <a-card class="card" bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="客户名称"
            >
              <a-input
                placeholder="请选择客户"
                readOnly
                v-decorator="[
                'corpName',
                {rules: [{ required: false, message: '请选择客户'}]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="运单编号"
            >
              <a-input
                placeholder="请输入运单编号"
                v-decorator="[
              'waybillNo',
              {rules: [{ required: false, message: '请输入运单编号'}]}
            ]" />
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
                v-decorator="['fromArea',{rules: [{ required: false, message: '请选择起发区域'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="提货地址"
            >
              <a-input
                placeholder="请输入提货地址"
                v-decorator="[
              'fromAddress',
              {rules: [{ required: false, message: '请输入提货地址'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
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
                v-decorator="['toArea',{rules: [{ required: false, message: '请选择目的区域'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="卸货地址"
            >
              <a-input
                placeholder="请输入卸货地址"
                v-decorator="[
              'toAddress',
              {rules: [{ required: false, message: '请输入卸货地址'}]}
            ]" />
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
                placeholder="请选择要求装车时间"
                v-decorator="['loadDate', {rules: [{ required: false, message: '请选择要求装车时间' }]}]"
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
                placeholder="请选择要求卸车时间"
                v-decorator="['unloadDate', {rules: [{ required: false, message: '请选择要求卸车时间' }]}]"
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
              <a-select v-decorator="['goodsId', {rules: [{ required: false, message: '请选择货物名称' }]}]" placeholder="请选择货物名称">
                <a-select-option v-for="goods in goodss" :key="goods.goodsId">{{goods.goodsName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="重量"
            >
              <a-input-number
                style="width: 100%"
                placeholder="请输入重量"
                v-decorator="[
              'weight',
              {rules: [{ required: false, message: '请输入重量'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="体积"
            >
              <a-input-number
                style="width: 100%"
                placeholder="请输入体积"
                v-decorator="[
              'volume',
              {rules: [{ required: false, message: '请输入体积'}]}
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
              <a-select v-decorator="['packageId', {rules: [{ required: false, message: '请选择货物包装' }]}]" placeholder="请选择货物包装">
                <a-select-option v-for="pack in packages" :key="pack.packageId">{{pack.packageName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="装货方式"
            >
              <a-select v-decorator="['loadStyleId', {rules: [{ required: false, message: '请选择装货方式' }]}]" placeholder="请选择装货方式">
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
              label="结算方式"
            >
              <a-select v-decorator="['payStyleId', {rules: [{ required: false, message: '请选择结算方式' }]}]" placeholder="请选择结算方式">
                <a-select-option v-for="payStyle in payStyles" :key="payStyle.paystyleId">{{payStyle.paystyleName}}</a-select-option>
              </a-select>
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
                :min="0"
                :max="99999999"
                :precision="2"
                :step="0.01"
                placeholder="请输入代收货款"
                v-decorator="[
              'helpAmt',
              {rules: [{ required: false, message: '请输入代收货款'}]}
            ]" />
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
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>
  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getShipGoodsOrderById } from '@/api/order/order'
import { listAreaTree } from '@/api/basic/area'
import { listGoodsAll } from '@/api/basic/goods'
import { listLoadStyleAll } from '@/api/basic/loadstyle'
import { listPackageAll } from '@/api/basic/package'
import { listPayStyleAll } from '@/api/basic/paystyle'

export default {
  name: 'GoodsOrderDetail',
  mixins: [mixin, mixinDevice],
  components: {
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
      goodsOrderId: '',
      custId: '',
      areaTreeData: [],
      fromProvinceId: '',
      fromCityId: '',
      fromAreaId: '',
      toProvinceId: '',
      toCityId: '',
      toAreaId: '',
      goodss: [],
      packages: [],
      loadStyles: [],
      payStyles: []
    }
  },
  mounted () {
    this.loadEditInfo()
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    loadEditInfo () {
      const { form } = this
      getShipGoodsOrderById(this.$route.query.goodsOrderId).then(res => {
        const formData = pick(res.data, ['corpName','waybillNo','fromAddress', 'toAddress', 'goodsId', 'weight', 'volume', 'qty', 'packageId', 'loadStyleId', 'payStyleId', 'helpAmt', 'descr'])
        formData.loadDate = new moment(res.data.loadDate)
        formData.unloadDate = new moment(res.data.unloadDate)
        formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
        formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
        form.setFieldsValue(formData)
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId
        this.custId = res.data.custId
        this.goodsOrderId = res.data.goodsOrderId
        this.loadBasicData()
      }).catch(err => {
        console.log('getShipGoodsOrderById catch ', err)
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

      listLoadStyleAll().then(res => {
        this.loadStyles = res.data
      }).catch(err => {
        console.log('listLoadStyleAll catch ', err)
      })

      listPayStyleAll().then(res => {
        this.payStyles = res.data
      }).catch(err => {
        console.log('listPayStyleAll catch ', err)
      })
    }
  }
}
</script>
