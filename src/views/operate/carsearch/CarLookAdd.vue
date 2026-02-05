<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
      <a-card class="card" title="车辆派遣信息" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="要求装车时间"
            >
              <a-date-picker
                style="width: 100%"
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
              label="重量"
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
              label="体积"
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
              {rules: [{ required: true, message: '请输入数量'}]}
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
              label="需求车长"
            >
              <a-select mode='multiple' v-decorator="['carLengthId', {rules: [{ required: true, message: '请选择需求车长' }]}]" placeholder="请选择需求车长">
                <a-select-option v-for="carLength in carLengths" :key="carLength.lengthId">{{carLength.lengthName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="需求车型"
            >
              <a-select v-decorator="['carTypeId', {rules: [{ required: true, message: '请选择需求车型' }]}]" placeholder="请选择需求车型">
                <a-select-option v-for="carType in carTypes" :key="carType.typeId">{{carType.typeName}}</a-select-option>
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
              label="结算方式"
            >
              <a-select v-decorator="['payStyleId', {rules: [{ required: true, message: '请选择结算方式' }]}]" placeholder="请选择结算方式">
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
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="抢单方式"
            >
              <a-select v-decorator="['getorder', {rules: [{ required: true, message: '请选择抢单方式' }]}]" placeholder="请选择抢单方式">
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
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请选择地区'}]}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'fromAddress'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleFromAreaChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入装货详细地址'}]}]"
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
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请选择地区'}]}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'toAddress'">
              <a-input
                :key="col"
                style="margin: -5px 0"
                @change="e => handleToAreaChange(e.target.value, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入卸货详细地址'}]}]"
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

      <a-card class="card" title="订单信息" :bordered="false">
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
      </a-card>
    </a-form>
    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import { calculateListShipGoodsOrder, lookCar } from '@/api/order/order'
import { listAreaTree } from '@/api/basic/area'
import { listGoodsAll } from '@/api/basic/goods'
import { listPackageAll } from '@/api/basic/package'
import { listCarTypeAll } from '@/api/basic/cartype'
import { listCarLengthAll } from '@/api/basic/carlength'
import { listLoadStyleAll } from '@/api/basic/loadstyle'
import { listPayStyleAll } from '@/api/basic/paystyle'

export default {
  name: 'CarLookAdd',
  mixins: [mixin, mixinDevice, mixinDictionary],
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
      areaTreeData: [],
      goodss: [],
      packages: [],
      carTypes: [],
      carLengths: [],
      loadStyles: [],
      payStyles: [],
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
      toData: []
    }
  },
  mounted () {
    this.loadBasicData()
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
        item.fromProvinceId = item.area[0]
        item.fromCityId = item.area[1]
        item.fromAreaId = item.area[2]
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
        item.toProvinceId = item.area[0]
        item.toCityId = item.area[1]
        item.toAreaId = item.area[2]
      })
    },
    removeGoodsRow (key) {
      const newData = this.goodsData.filter(item => item.key !== key)
      this.goodsData = newData
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.assignId = this.assignId
          values.carId = this.carId
          values.driverId = this.driverId
          values.goodsOrders = this.goodsData
          values.fromCitys = this.fromData
          values.toCitys = this.toData
          if(values.carLengthId) {
            let carLengths = []
            values.carLengthId.map(item => {
              carLengths.push({carLengthId: item})
            })
            values.carLengths = carLengths
          }
          /*lookCar(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `找车成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('lookCar catch ', err)
          })*/
        }
      })
    },
    loadBasicData (){
      const { form } = this
      const goodsOrderIds = this.$route.query.goodsOrderIds.split(',')
      /*calculateListShipGoodsOrder({goodsOrderIds: goodsOrderIds}).then(res => {
        if (res.data) {
          let goodsData = res.data.goodsOrders
          goodsData.map(item => {
            item.key = item.goodsOrderId
          })
          this.goodsData = goodsData
          const rowData = res.data
          const formData = pick(rowData, ['goodsId', 'weight', 'volume', 'qty', 'packageId', 'loadStyleId', 'payStyleId', 'helpAmt', 'descr'])
          formData.loadDate = new moment(rowData.loadDate)
          formData.unloadDate = new moment(rowData.unloadDate)
          form.setFieldsValue(formData)
        }
      }).catch(err => {
        console.log('getShipGoodsOrderById catch ', err)
      })*/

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
    }
  }
}
</script>
