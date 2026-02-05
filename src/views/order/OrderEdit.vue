<template>
  <div>
    <a-modal
      title="订单编辑"
      :width="1000"
      :dialog-style="{ top: '10px' }"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-card :hoverable="true" >
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <corp-select-form
              label="货主公司"
              :formItemProps="{
                 labelCol: labelCol,
                 wrapperCol: wrapperCol
              }"
              :syncValue="syncCorp"
              requiredMessages="请输入货主公司"
              required
            />
          </a-col>
          <a-col :span="12">
            <client-select-form
              label="客户名称"
              :formItemProps="{
                 labelCol: labelCol,
                 wrapperCol: wrapperCol
              }"
              :syncValue="syncClient"
              requiredMessages="请输入客户名称"
              required
            />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="订单日期"
            >
              <a-date-picker
                style="width: 100%"
                format='YYYY-MM-DD'
                :show-time="{ format: 'YYYY-MM-DD' }"
                placeholder="请选择订单日期"
                v-decorator="['orderDate', {rules: [{ required: true, message: '请选择订单日期' }]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="客户单号"
            >
              <a-input
                placeholder="请输入客户单号"
                v-decorator="[
              'waybillNo',
              {rules: [{ required: true, message: '请输入客户单号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        </a-card>
        <a-card :hoverable="true">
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
              label="装车时间"
            >
              <a-date-picker
                style="width: 100%"
                format='YYYY-MM-DD HH:mm'
                :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
                placeholder="请选择要求装车时间"
                v-decorator="['askloadDate', {rules: [{ required: true, message: '请选择要求装车时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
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
              {rules: [{ required: true, message: '请输入提货地址'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="提货联系人"
            >
              <a-input
                placeholder="请输入提货联系人"
                v-decorator="[
              'fromRexman',
              {rules: [{ required: true, message: '请输入提货联系人'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系人电话"
            >
              <a-input
                placeholder="请输入提货联系人电话"
                v-decorator="[
              'fromMobile',
              {rules: [{ required: true, message: '请输入提货联系人电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        </a-card>
        <a-card :hoverable="true">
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
                v-decorator="['toArea',{rules: [{ required: true, message: '请选择目的区域'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="卸车时间"
            >
              <a-date-picker
                style="width: 100%"
                format='YYYY-MM-DD HH:mm'
                :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
                placeholder="请选择要求卸车时间"
                v-decorator="['askunloadDate', {rules: [{ required: true, message: '请选择要求卸车时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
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
              {rules: [{ required: true, message: '请输入卸货地址'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="卸货联系人"
            >
              <a-input
                placeholder="请输入卸货联系人"
                v-decorator="[
              'toRexman',
              {rules: [{ required: true, message: '请输入卸货联系人'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系人电话"
            >
              <a-input
                placeholder="请输入卸货联系人电话"
                v-decorator="[
              'toMobile',
              {rules: [{ required: true, message: '请输入卸货联系人电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        </a-card>
        <a-card :hoverable="true">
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
              label="货物包装"
            >
              <a-select v-decorator="['packageId', {rules: [{ required: true, message: '请选择货物包装' }]}]" placeholder="请选择货物包装">
                <a-select-option v-for="pack in packages" :key="pack.packageId">{{pack.packageName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="货物重量"
            >
              <a-input
                style="width: 100%"
                placeholder="请输入重量"
                v-decorator="[
                'weight',
                {rules: [{ required: false, message: '请输入重量'}]}]"  addon-after="吨"/>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="货物体积"
            >
              <a-input
                style="width: 100%"
                placeholder="请输入体积"
                v-decorator="[
                'volume',
                {rules: [{ required: false, message: '请输入体积'}]}]"  addon-after="方"/>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="货物数量"
            >
              <a-input
                style="width: 100%"
                placeholder="请输入数量"
                v-decorator="[
              'qty',
              {rules: [{ required: true, message: '请输入数量'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="代收货款"
            >
              <a-input
                style="width: 100%"
                :min="0"
                :max="99999999"
                :precision="2"
                :step="0.01"
                placeholder="请输入代收货款"
                v-decorator="[
              'helpAmt',
              {rules: [{ required: false, message: '请输入代收货款'}]}]" addon-after="元"/>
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
              <a-select v-decorator="['paystyleId', {rules: [{ required: true, message: '请选择结算方式' }]}]" placeholder="请选择结算方式">
                <a-select-option v-for="payStyle in payStyles" :key="payStyle.paystyleId">{{payStyle.paystyleName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="装货方式"
            >
              <a-select v-decorator="['loadstyleId', {rules: [{ required: true, message: '请选择装货方式' }]}]" placeholder="请选择装货方式">
                <a-select-option v-for="loadStyle in loadStyles" :key="loadStyle.loadstyleId">{{loadStyle.loadstyleName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        </a-card>
        <a-card :hoverable="true">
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
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import { updateOrder, getOrderById } from '@/api/order/order'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"
import ClientSelectForm from "@/views/components/client/ClientSelectForm"

import { listAreaTree } from '@/api/basic/area'
import { listGoodsAll } from '@/api/basic/goods'
import { listPackageAll } from '@/api/basic/package'
import { listLoadStyleAll } from '@/api/basic/loadstyle'
import { listPayStyleAll } from '@/api/basic/paystyle'

export default {
  name: 'OrderEdit',
  components: {
    CorpSelectForm,
    ClientSelectForm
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
      localVisible: false,
      orderId: '',
      corpId: '',
      clientId: '',
      syncCorp: [],
      syncClient: [],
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
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
      this.loadBasicData()
    },
    handleOk () {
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
            toAreaId: this.toAreaId,
            corpId: this.corpId,
            clientId: this.clientId,
            orderId: this.orderId
          }

          values.orderDate = values.orderDate.format('YYYY-MM-DD HH:mm')
          values.askloadDate = values.askloadDate.format('YYYY-MM-DD HH:mm')
          values.askunloadDate = values.askunloadDate.format('YYYY-MM-DD HH:mm')

          const dictJson = Object.assign(did, values);
          updateOrder(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `订单修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateOrder catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (orderId) {
      const { form } = this
      getOrderById(orderId).then(res => {
        const formData = pick(res.data, ['corpId','clientId','waybillNo','fromAddress','fromRexman','fromMobile', 'toAddress','toRexman','toMobile', 'goodsId', 'weight', 'volume', 'qty', 'packageId', 'loadstyleId', 'paystyleId', 'helpAmt', 'descr'])
        formData.orderDate = new moment(res.data.orderDate)
        formData.askloadDate = new moment(res.data.askloadDate)
        formData.askunloadDate = new moment(res.data.askunloadDate)
        formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
        formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
        form.setFieldsValue(formData)
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId
        this.corpId = res.data.corpId
        this.clientId = res.data.clientId
        this.orderId = res.data.orderId

        this.syncCorp = [{text: res.data.corpName, value: res.data.corpId }]
        this.syncClient = [{text: res.data.clientName, value: res.data.clientId }]
      }).catch(err => {
        console.log('getOrderById catch ', err)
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
