<template>
  <div>
    <a-form :form="form" class="form">
      <a-card class="card" title="装货信息" :bordered="false">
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
                v-decorator="['fromArea',{rules: [{ required: false, message: '请选择起发城市'}]}]">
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
                v-decorator="['toArea',{rules: [{ required: false, message: '请选择目的城市'}]}]">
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
                  v-decorator="['loadDate', {rules: [{ required: false, message: '请选择装车时间' }]}]"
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
                  v-decorator="['unloadDate', {rules: [{ required: false, message: '请选择卸车时间' }]}]"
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
                label="重量(吨)"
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
                label="体积(方)"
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
                <a-select v-decorator="['packageId', {rules: [{ required: false, message: '请选择货物包装' }]}]" placeholder="请选择货物包装">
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
                <a-select v-decorator="['carTypeId', {rules: [{ required: false, message: '请选择需求车型' }]}]" placeholder="请选择需求车型">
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
                <a-select mode='multiple' v-decorator="['carLengthId', {rules: [{ required: false, message: '请选择需求车长' }]}]" placeholder="请选择需求车长">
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
                label="抢单方式"
              >
                <a-select v-decorator="['getorder', {rules: [{ required: false, message: '请选择抢单方式' }]}]" placeholder="请选择抢单方式">
                  <a-select-option value="1">竞价</a-select-option>
                  <a-select-option value="2">一口价</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="运费报价"
              >
                <a-input-number
                  style="width: 100%"
                  v-decorator="[
                'biddingPrice',
                {rules: [{ required: false, message: '请输入运费报价'}]}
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
                label="客户名称"
              >
                <a-input
                  placeholder="请选择客户"
                  readOnly
                  v-decorator="[
                  'custName',
                  {rules: [{ required: false, message: '请选择客户'}]}]"
                />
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
          </template>
          <template slot="operation" slot-scope="text, record">
              <span>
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
          <template v-for="(col, i) in ['area', 'toAddress']" :slot="col" slot-scope="text, record">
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
          </template>
          <template slot="operation" slot-scope="text, record">
              <span>
                  <a-popconfirm title="是否要删除此行？" @confirm="removeToArea(record.key)">
                    <a>删除</a>
                  </a-popconfirm>
                </span>
          </template>
        </a-table>
        <a-button style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addToArea">新增卸货地址</a-button>
      </a-card>
    </a-form>

    <a-card class="card" title="货源报价信息" :bordered="false">
      <s-table
        ref="table"
        size="default"
        rowKey="priceId"
        :columns="columns"
        :data="loadData"
        class="pro-table ellipsis nowrap fixed"
      >

        <span slot="serial" slot-scope="text, record, index">
            {{ index + 1 }}
        </span>

        <span slot="action" slot-scope="text, record">
            <a-popconfirm @confirm="handleDeal(record)" okText="是" cancelText="否" v-if="!successFlag">
              <template slot="title">
                <p>确认成交吗?</p>
              </template>
              <a href="#">成交</a>
            </a-popconfirm>
        </span>
      </s-table>
    </a-card>
    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleEdit" v-if="!successFlag" :loading="loading" >修改</a-button>
      <a-button style="margin-left: 8px" type="primary" @click="handlePrice" v-if="!successFlag" :loading="loading" >报价</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <a-modal
      title="货源报价"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="confirmLoading"
      v-model="visible"
      @ok="handleOk">
      <a-form :form="formPrice" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="18">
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
        <a-row class="form-row" :gutter="8">
          <a-col :span="18">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="货源报价"
            >
              <a-input-number :min="1" :precision="2" style="width: 100%" v-decorator="['price', {rules: [{ required: true, message: '请输入货源报价' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="18">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="报价描述"
            >
              <a-textarea rows="4" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>

    <driver-select-list ref="driverSelect" @change="handleDriverChange"/>

  </div>
</template>

<script>
  import moment from 'moment'
  import pick from 'lodash.pick'
  import { STable } from '@/components'
  import FooterToolBar from '@/components/FooterToolbar'
  import { mixin, mixinDevice } from '@/utils/mixin'
  import { checkPassSource, getShipGoodsSourceById, listShipGoodsSourcePricePage, saveShipGoodsSourcePrice, updateShipGoodsSourcePriceDeal, updateShipGoodsSource } from '@/api/source/graborder'
  import { listAreaTree } from '@/api/basic/area'
  import { listGoodsAll } from '@/api/basic/goods'
  import { listPackageAll } from '@/api/basic/package'
  import { listCarTypeAll } from '@/api/basic/cartype'
  import { listCarLengthAll } from '@/api/basic/carlength'
  import { listLoadStyleAll } from '@/api/basic/loadstyle'
  import { listPayStyleAll } from '@/api/basic/paystyle'
  import DriverSelectList from "../../../components/driver/DriverSelectList";
  import {mapGetters} from 'vuex';

  export default {
    name: 'FullcarnobidEdit',
    mixins: [mixin, mixinDevice],
    components: {
      DriverSelectList,
      FooterToolBar,
      STable
    },
    computed: {
      ...mapGetters(['yesOrNoEnum'])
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
        formPrice: this.$form.createForm(this),
        loading: false,
        version: '',
        custId: '',
        goodsSourceId: '',
        areaTreeData: [],
        goodss: [],
        packages: [],
        carTypes: [],
        carLengths: [],
        loadStyles: [],
        payStyles: [],
        visible: false,
        confirmLoading: false,
        driverId: '',
        carId: '',
        successFlag: false,
        fromColumns: [
          {
            title: '装货地',
            dataIndex: 'area',
            key: 'area',
            width: '40%',
            scopedSlots: { customRender: 'area' }
          },
          {
            title: '装货详细地址',
            dataIndex: 'fromAddress',
            key: 'fromAddress',
            width: '40%',
            scopedSlots: { customRender: 'fromAddress' }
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
            width: '40%',
            scopedSlots: { customRender: 'area' }
          },
          {
            title: '卸货详细地址',
            dataIndex: 'toAddress',
            key: 'toAddress',
            width: '40%',
            scopedSlots: { customRender: 'toAddress' }
          },
          {
            title: '操作',
            key: 'action',
            scopedSlots: { customRender: 'operation' }
          }
        ],
        toData: [],
        // 表头
        columns: [
          {
            title: '序号',
            width: 60,
            align: 'center',
            fixed: 'left',
            scopedSlots: { customRender: 'serial' }
          },
          {
            title: '司机姓名',
            width: 100,
            tooltip: true,
            dataIndex: 'driverName'
          },
          {
            title: '车牌号码',
            width: 100,
            tooltip: true,
            dataIndex: 'carNo'
          },
          {
            title: '报价',
            width: 100,
            tooltip: true,
            dataIndex: 'price'
          },
          {
            title: '描述',
            width: 300,
            tooltip: true,
            dataIndex: 'descr'
          },
          {
            title: '是否成交',
            width: 100,
            tooltip: true,
            dataIndex: 'successFlag',
            customRender: (text) => {
              if (text) {
                return text.descr
              }
            }
          },
          {
            title: '成交时间',
            width: 150,
            tooltip: true,
            dataIndex: 'successTime'
          },
          {
            title: '操作',
            dataIndex: 'action',
            width: 100,
            fixed: 'right',
            scopedSlots: { customRender: 'action' }
          }
        ],
        // 加载数据方法 必须为 Promise 对象
        loadData: parameter => {
          const params = Object.assign(parameter, {goodsSourceId : this.$route.query.goodsSourceId})
          return listShipGoodsSourcePricePage(params)
            .then(res => {
              return res.data
            }).catch(err => {
              console.log('listShipGoodsSourcePricePage catch ', err)
            })
        }
      }
    },
    mounted () {
      this.loadEditInfo()
    },
    methods: {
      handleGoBack () {
        this.$router.back()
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
      handleEdit() {
        const { form: { validateFields } } = this
        validateFields((err, values) => {
          if (!err) {
            this.loading = true
            values.goodsSourceId = this.goodsSourceId
            values.fromCitys = this.fromData
            values.toCitys = this.toData
            values.custId = this.custId
            values.version = this.version
            values.loadDate = values.loadDate.format('YYYY-MM-DD HH:mm')
            values.unloadDate = values.unloadDate.format('YYYY-MM-DD HH:mm')
            if(values.carLengthId) {
              let carLengths = []
              values.carLengthId.map(item => {
                carLengths.push({carLengthId: item})
              })
              values.carLengths = carLengths
            }
            updateShipGoodsSource(values).then(res => {
              this.$notification.success({
                message: '成功',
                description: `货源修改成功`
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
      handleDeal(value) {
        updateShipGoodsSourcePriceDeal(value.priceId).then(res => {
          this.$notification.success({
            message: '成功',
            description: `货源成交成功`
          })
          this.loadEditInfo()
          this.$refs.table.refresh(true)
        }).catch(err => {
          console.log('saveShipGoodsSourcePrice catch ', err)
        })
      },
      handlePrice () {
        this.visible = true
      },
      handleOk () {
        const { formPrice: { validateFields } } = this
        validateFields((err, values) => {
          if (!err) {
            this.confirmLoading = true
            values.driverId = this.driverId
            values.carId = this.carId
            values.goodsSourceId = this.goodsSourceId
            saveShipGoodsSourcePrice(values).then(res => {
              this.$notification.success({
                message: '成功',
                description: `货源报价成功`
              })
              this.confirmLoading = false
              this.visible = false
              this.$refs.table.refresh(true)
            }).catch(err => {
              this.confirmLoading = false
              console.log('saveShipGoodsSourcePrice catch ', err)
            })
          }
        })
      },
      handleDriverSearch() {
        this.$refs.driverSelect.open()
      },
      handleDriverChange(selectedRows) {
        this.driverId = selectedRows[0].driverId
        this.carId = selectedRows[0].carId
        const { formPrice } = this
        formPrice.setFieldsValue({driverName: selectedRows[0].driverName})
      },
      loadEditInfo () {
        const { form } = this
        getShipGoodsSourceById(this.$route.query.goodsSourceId).then(res => {
          const formData = pick(res.data, ['custName', 'getorder', 'biddingPrice', 'goodsId', 'weight', 'volume', 'qty', 'packageId', 'carTypeId', 'loadStyleId', 'payStyleId', 'helpAmt','sinceritygoldAmt', 'descr'])
          formData.loadDate = new moment(res.data.loadDate)
          formData.unloadDate = new moment(res.data.unloadDate)
          formData.getorder = res.data.getorder ? res.data.getorder.type : ''
          formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
          formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
          let carLengths = []
          res.data.carLengths.map(item => {
            carLengths.push(item.carLengthId)
          })
          formData.carLengthId = carLengths
          form.setFieldsValue(formData)
          this.fromProvinceId = res.data.fromProvinceId
          this.fromCityId = res.data.fromCityId
          this.fromAreaId = res.data.fromAreaId
          this.toProvinceId = res.data.toProvinceId
          this.toCityId = res.data.toCityId
          this.toAreaId = res.data.toAreaId
          this.goodsSourceId = res.data.goodsSourceId
          this.version = res.data.version
          this.custId = res.data.custId
          if (res.data.successFlag.type === this.yesOrNoEnum.yes.type) {
            this.successFlag = true
          }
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
        }).catch(err => {
          console.log('getShipGoodsSourceById catch ', err)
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
