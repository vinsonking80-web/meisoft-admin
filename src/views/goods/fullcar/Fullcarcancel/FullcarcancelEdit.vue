<template>
  <div>
    <a-form :form="form" class="form">
      <a-card class="card" title="竞价信息" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="竞价方式"
            >
              {{goodsSourceMethod.descr}}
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
              label="竞价金额"
            >
              <a-input-number
                style="width: 100%"
                placeholder="请输入竞价金额"
                v-decorator="['custingPrice',{rules: [{ required: false, message: '请输入竞价金额'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>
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
              <a-select mode='multiple' v-decorator="['carTypeId', {rules: [{ required: false, message: '请选择需求车型' }]}]" placeholder="请选择需求车型">
                <a-select-option v-for="carType in carTypes" :key="carType.typeId">{{carLength.typeName}}</a-select-option>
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
      <a-card class="card" title="装货地址" :bordered="false">
        <a-table
          :columns="fromColumns"
          :dataSource="fromData"
          :pagination="false"
        >
          <template v-for="(col, i) in ['area', 'fromAddress']" :slot="col" slot-scope="text, record">
            <template v-if="col === 'area'">
              {{record.fromProvinceName + '/' + record.fromCityName + '/' + record.fromAreaName}}
            </template>
            <template v-else-if="col === 'fromAddress'">
              {{record.fromAddress}}
            </template>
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
            <template v-if="col === 'area'">
              {{record.toProvinceName + '/' + record.toCityName + '/' + record.toAreaName}}
            </template>
            <template v-else-if="col === 'toAddress'">
              {{record.toAddress}}
            </template>
          </template>
        </a-table>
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

      </s-table>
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
  import { STable } from '@/components'
  import FooterToolBar from '@/components/FooterToolbar'
  import { mixin, mixinDevice } from '@/utils/mixin'
  import { getShipGoodsHostById, listShipGoodsSourcePricePage } from '@/api/source/graborder'
  import { listAreaTree } from '@/api/basic/area'
  import { listGoodsAll } from '@/api/basic/goods'
  import { listPackageAll } from '@/api/basic/package'
  import { listCarTypeAll } from '@/api/basic/cartype'
  import { listCarLengthAll } from '@/api/basic/carlength'
  import { listLoadStyleAll } from '@/api/basic/loadstyle'
  import { listPayStyleAll } from '@/api/basic/paystyle'
  import {mapGetters} from 'vuex'

  export default {
    name: 'FullcarcancelEdit',
    mixins: [mixin, mixinDevice],
    components: {
      FooterToolBar,
      STable
    },
    computed: {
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
        isGrab: true,
        goodsSourceMethod: {},
        closingPriceLable: '运费报价',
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
        carId: '',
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
            title: '报价',
            width: 100,
            tooltip: true,
            dataIndex: 'custingPrice'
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
            title: '报价时间',
            width: 150,
            tooltip: true,
            dataIndex: 'createTime'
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
      loadEditInfo () {
        const { form } = this
        getShipGoodsHostById(this.$route.query.goodsSourceId).then(res => {
          const formData = pick(res.data, [ 'getorder', 'goodsId', 'weight', 'volume', 'qty', 'packageId', 'loadStyleId', 'payStyleId', 'helpAmt','sinceritygoldAmt','staningPrice', 'custingPrice', 'descr'])
          formData.loadDate = new moment(res.data.loadDate)
          formData.unloadDate = new moment(res.data.unloadDate)
          formData.getorder = res.data.getorder ? res.data.getorder.type : ''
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
          this.fromProvinceId = res.data.fromProvinceId
          this.fromCityId = res.data.fromCityId
          this.fromAreaId = res.data.fromAreaId
          this.toProvinceId = res.data.toProvinceId
          this.toCityId = res.data.toCityId
          this.toAreaId = res.data.toAreaId
          this.goodsSourceId = res.data.goodsSourceId
          this.version = res.data.version
          this.custId = res.data.custId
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
