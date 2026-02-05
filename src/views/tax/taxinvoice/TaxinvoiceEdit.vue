<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
      <a-card class="card" title="开票信息" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="企业名称"
            >
              <a-input
                readOnly
                placeholder="请输入企业名称"
                v-decorator="['corpName',{rules: [{ required: true, message: '请输入企业名称'}]}]" />
            </a-form-item>
          </a-col>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="开票时间"
              >
                <a-date-picker
                  style="width: 100%"
                  placeholder="请选择开票时间"
                  v-decorator="['invoiceTime', {rules: [{ required: true, message: '请选择开票时间' }]}]"
                />
              </a-form-item>
            </a-col>
          </a-row>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="发票抬头"
            >
              <a-input
                placeholder="请输入发票抬头"
                v-decorator="['unitName',{rules: [{ required: true, message: '请输入发票抬头'}]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="纳税人识别号"
            >
              <a-input
                placeholder="请输入纳税人识别号"
                v-decorator="['taxNo',{rules: [{ required: true, message: '请输入纳税人识别号'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="基本开户银行"
            >
              <a-input
                placeholder="请输入基本开户银行"
                v-decorator="['bank',{rules: [{ required: true, message: '请输入基本开户银行'}]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="基本开户账号"
            >
              <a-input
                placeholder="请输入基本开户账号"
                v-decorator="['card',{rules: [{ required: true, message: '请输入基本开户账号'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="注册场所地址"
            >
              <a-input
                placeholder="请输入注册场所地址"
                v-decorator="['address',{rules: [{ required: true, message: '请输入注册场所地址'}]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="注册固定电话"
            >
              <a-input
                placeholder="请输入注册固定电话"
                v-decorator="['phone',{rules: [{ required: true, message: '请输入注册固定电话'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="实际收票人"
            >
              <a-input
                placeholder="请输入实际收票人"
                v-decorator="['rexman',{rules: [{ required: true, message: '请输入实际收票人'}]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="收件人联系电话"
            >
              <a-input
                placeholder="请输入收件人联系电话"
                v-decorator="['mobil',{rules: [{ required: true, message: '请输入收件人联系电话'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="开票金额"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['invoiceAmt', {rules: [{ required: true, message: '请输入开票金额' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="国家税率"
            >
              <a-input-number :min="0" :precision="4" style="width: 100%" @change="handleCountryTaxRateChange" v-decorator="['countryTaxRate', {rules: [{ required: true, message: '请输入国家税率' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="国家税金"
            >
              <a-input-number :min="0" style="width: 100%" v-decorator="['countryTaxAmt', {rules: [{ required: true, message: '请输入国家税金' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="客户税金"
            >
              <a-input-number :min="0" style="width: 100%" v-decorator="['corpTaxAmt', {rules: [{ required: true, message: '请输入客户税金' }]}]" />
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

      <a-card class="card" title="开票明细" :bordered="false">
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
          <template v-for="(col, i) in ['assignId', 'carNo','driverName','fromCityName','toCityName','contractAmt','attachAmt','invoiceAmt','corpTaxRate','taxAmt','descr']" :slot="col" slot-scope="text, record">
            <a-form-item v-if="col === 'invoiceAmt'">
              <a-input-number
                style="width: 100%"
                :min="1"
                :key="col"
                @change="e => handleChange(e, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入开票金额'}], initialValue: text}]"
              />
            </a-form-item>
            <a-form-item v-else-if="col === 'taxAmt'">
              <a-input-number
                style="width: 100%"
                :min="1"
                :key="col"
                @change="e => handleChange(e, record.key, col)"
                v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入税金'}], initialValue: text}]"
              />
            </a-form-item>
            <a-form-item v-else>{{ text }}</a-form-item>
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
import pick from 'lodash.pick'
import moment from 'moment'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
//import { listShipAssgin } from '@/api/order/carassgin'
import { getTaxinvoiceById, updateTaxinvoice } from '@/api/tax/taxinvoice'

export default {
  name: 'TaxinvoiceEdit',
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
      corpId: '',
      invoiceId: '',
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
          title: '派遣编号',
          dataIndex: 'assignId',
          key: 'assignId',
          width: 180,
          fixed: 'left',
          scopedSlots: { customRender: 'assignId' }
        },
        {
          title: '车牌号码',
          dataIndex: 'carNo',
          key: 'carNo',
          width: 100,
          fixed: 'left',
          scopedSlots: { customRender: 'carNo' }
        },
        {
          title: '司机姓名',
          dataIndex: 'driverName',
          key: 'driverName',
          width: 100,
          fixed: 'left',
          scopedSlots: { customRender: 'driverName' }
        },
        {
          title: '起发市',
          dataIndex: 'fromCityName',
          key: 'fromCityName',
          width: 100,
          fixed: 'left',
          scopedSlots: { customRender: 'fromCityName' }
        },
        {
          title: '目的市',
          dataIndex: 'toCityName',
          key: 'toCityName',
          width: 100,
          fixed: 'left',
          scopedSlots: { customRender: 'toCityName' }
        },
        {
          title: '合同运费',
          dataIndex: 'contractAmt',
          key: 'contractAmt',
          width: 100,
          scopedSlots: { customRender: 'contractAmt' }
        },
        {
          title: '附加费用',
          dataIndex: 'attachAmt',
          key: 'attachAmt',
          width: 100,
          scopedSlots: { customRender: 'attachAmt' }
        },
        {
          title: '开票金额',
          dataIndex: 'invoiceAmt',
          key: 'invoiceAmt',
          width: 150,
          scopedSlots: { customRender: 'invoiceAmt' }
        },
        {
          title: '客户税点',
          dataIndex: 'corpTaxRate',
          key: 'corpTaxRate',
          width: 100,
          scopedSlots: { customRender: 'corpTaxRate' }
        },
        {
          title: '税金',
          dataIndex: 'taxAmt',
          key: 'taxAmt',
          width: 150,
          scopedSlots: { customRender: 'taxAmt' }
        },
        {
          title: '备注',
          dataIndex: 'descr',
          key: 'descr',
          width: 300,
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
      goodsData: []
    }
  },
  mounted () {
    this.loadEditInfo()
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    removeGoodsRow (key) {
      const newData = this.goodsData.filter(item => item.key !== key)
      this.goodsData = newData
    },
    handleCountryTaxRateChange(countryTaxRate) {
      const { form } = this
      const invoiceAmt = form.getFieldValue('invoiceAmt')
      if (countryTaxRate && invoiceAmt) {
        form.setFieldsValue({countryTaxAmt: this.$filters.toFixed(invoiceAmt * countryTaxRate)})
      }
    },
    handleChange (value, key, column) {
      const newData = [...this.goodsData]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.goodsData = newData
      }
      if (column === 'invoiceAmt') {
         this.calculateInvoiceAmt()
      }
      if (column === 'taxAmt') {
        this.calculateTaxAmt()
      }
    },
    calculateTaxAmt () {
      const { form } = this
      let corpTaxAmt = 0
      this.goodsData.map(item => {
        corpTaxAmt += item.taxAmt
      })
      form.setFieldsValue({corpTaxAmt: corpTaxAmt})
    },
    calculateInvoiceAmt () {
      const { form } = this
      let invoiceAmt = 0
      let corpTaxAmt = 0
      this.goodsData.map(item => {
        invoiceAmt += item.invoiceAmt
        item.taxAmt = this.$filters.toFixed(item.invoiceAmt * item.corpTaxRate)
        corpTaxAmt += item.taxAmt
      })
      const countryTaxRate = form.getFieldValue('countryTaxRate')
      form.setFieldsValue({invoiceAmt: invoiceAmt, countryTaxAmt: this.$filters.toFixed(invoiceAmt * countryTaxRate), corpTaxAmt: corpTaxAmt})
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.corpId = this.corpId
          values.assgins = this.goodsData
          values.invoiceId = this.invoiceId
          updateTaxinvoice(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `开票申请修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateTaxinvoice catch ', err)
          })
        }
      })
    },
    loadEditInfo (){
      const { form } = this
      getTaxinvoiceById(this.$route.query.invoiceId).then(res => {
        const formData = pick(res.data, ['corpName', 'unitName','taxNo','bank', 'card', 'address', 'phone', 'rexman', 'mobil', 'invoiceAmt', 'countryTaxRate', 'countryTaxAmt', 'corpTaxAmt','descr'])
        formData.invoiceTime = new moment(res.data.invoiceTime)
        form.setFieldsValue(formData)
        this.invoiceId = res.data.invoiceId
        this.corpId = res.data.corpId
        /*listShipAssgin({invoiceId: res.data.invoiceId}).then(res => {
          let attachs = res.data
          attachs.map(item => {
            item.key = item.assignId
          })
          this.goodsData = attachs
        }).catch(err => {
          console.log('listShipAssgin catch ', err)
        })*/
      }).catch(err => {
        console.log('getTaxinvoiceById catch ', err)
      })
    }
  }
}
</script>