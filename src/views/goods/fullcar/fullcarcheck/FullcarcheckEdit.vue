<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
      <a-card class="card" title="装货信息" :bordered="false">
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
              <a-input
                placeholder="请选择客户"
                readOnly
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
                  placeholder="请选择卸车时间"
                  format='YYYY-MM-DD HH:mm'
                  :show-time="{ format: 'YYYY-MM-DD HH:mm' }"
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
              <a-select v-decorator="['getorder', {rules: [{ required: true, message: '请选择抢单方式' }]}]" placeholder="请选择抢单方式">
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
                v-decorator="[
                'staningPrice',
                {rules: [{ required: true, message: '请输入标准价格'}]}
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
                v-decorator="[
                'biddingPrice',
                {rules: [{ required: true, message: '请输入运费报价'}]}
              ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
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
      </a-card>
      <a-card class="card" title="装货地址" :bordered="false">
        <a-table
          :columns="fromColumns"
          :dataSource="fromData"
          :pagination="false"
        >
          <template v-for="(col, i) in ['area', 'fromAddress']" :slot="col" slot-scope="text, record">
            <a-form-item v-if="col === 'area'">
              <a-cascader
                :key="col"
                :options="areaTreeData"
                placeholder="请选择地区"
                style="margin: -5px 0"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请选择地区'}],initialValue: [record.fromProvinceId, record.fromCityId, record.fromAreaId]}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'fromAddress'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入装货详细地址'}],initialValue: record.fromAddress}]"
              />
            </a-form-item>
          </template>
        </a-table>
      </a-card>
      <a-card class="card" title="卸货地址" :bordered="false">
        <a-table
          :columns="toColumns"
          :dataSource="toData"
          :pagination="false"
        >
          <template v-for="(col, i) in ['area', 'toAddress']" :slot="col" slot-scope="text, record">
            <a-form-item v-if="col === 'area'">
              <a-cascader
                :key="col"
                :options="areaTreeData"
                placeholder="请选择地区"
                style="margin: -5px 0"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请选择地区'}],initialValue: [record.toProvinceId, record.toCityId, record.toAreaId]}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'toAddress'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入卸货详细地址'}],initialValue: record.toAddress}]"
              />
            </a-form-item>
          </template>
        </a-table>
      </a-card>
    </a-form>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">通过</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { checkPassSource, getShipGoodsHostById } from '@/api/source/graborder'
import { listAreaTree } from '@/api/basic/area'
import { listGoodsAll } from '@/api/basic/goods'
import { listPackageAll } from '@/api/basic/package'
import { listCarTypeAll } from '@/api/basic/cartype'
import { listCarLengthAll } from '@/api/basic/carlength'
import { listLoadStyleAll } from '@/api/basic/loadstyle'
import { listPayStyleAll } from '@/api/basic/paystyle'
import { listOrdertypeAll } from '@/api/basic/ordertype'
export default {
  name: 'FullcarcheckEdit',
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
      version: '',
      goodsSourceId: '',
      areaTreeData: [],
      custId: '',
      goodss: [],
      packages: [],
      carTypes: [],
      carLengths: [],
      loadStyles: [],
      payStyles: [],
      ordertypes: [],
      fromColumns: [
        {
          title: '装货地',
          dataIndex: 'area',
          key: 'area',
          width: '50%',
          scopedSlots: { customRender: 'area' }
        },
        {
          title: '装货详细地址',
          dataIndex: 'fromAddress',
          key: 'fromAddress',
          width: '50%',
          scopedSlots: { customRender: 'fromAddress' }
        }
      ],
      fromData: [],
      toColumns: [
        {
          title: '卸货地',
          dataIndex: 'area',
          key: 'area',
          width: '50%',
          scopedSlots: { customRender: 'area' }
        },
        {
          title: '卸货详细地址',
          dataIndex: 'toAddress',
          key: 'toAddress',
          width: '50%',
          scopedSlots: { customRender: 'toAddress' }
        }
      ],
      toData: []
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadEditInfo()
    })
  },
  methods: {
    handleGoBack () {
      this.$router.back()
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
            toAreaId: this.toAreaId,
            goodsSourceId: this.goodsSourceId,
            custId: this.custId,
            version: this.version
          }
          values.stopDate = values.stopDate.format('YYYY-MM-DD HH:mm')
          values.loadDate = values.loadDate.format('YYYY-MM-DD HH:mm')
          values.unloadDate = values.unloadDate.format('YYYY-MM-DD HH:mm')
          const dictJson = Object.assign(did, values);
          checkPassSource(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `发布货源审核成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('checkPassSource catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getShipGoodsHostById(this.$route.query.goodsSourceId).then(res => {
        const formData = pick(res.data, ['roadType', 'getorder', 'goodsId', 'weight', 'volume', 'qty', 'packageId',"ordertypeId", 'loadStyleId', 'payStyleId',"getorder",'staningPrice','biddingPrice', 'helpAmt','sinceritygoldAmt','custName', 'descr'])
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
        this.goodsSourceId = res.data.goodsSourceId
        this.custId = res.data.custId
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
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId
        this.loadBasicData()
      }).catch(err => {
        console.log('getShipGoodsHostById catch ', err)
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
