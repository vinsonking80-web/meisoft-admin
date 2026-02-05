<template>
  <div>
    <a-modal
      title="编码规则编辑"
      style="top: 100px;"
      :width="900"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="规则类型"
            >
              <a-select placeholder="请选择" v-decorator="['serialType',{rules: [{ required: true, message: '请输入规则类型'}]}]">
                <a-select-option :key="i.value" v-for="i in serialTypeOpts">{{i.name}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="单码"
            >
              <a-input
                placeholder="请输入单码"
                v-decorator="['serialNo',{rules: [{ required: true, message: '请输入单码'}]}]"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="省"
            >
              <a-select placeholder="请选择" v-decorator="['provinceId',{rules: [{ required: true, message: '请输入省'}]}]" @change="selectProvince">
                <a-select-option :key="i.areaId" v-for="i in provinceOpts">{{i.areaName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="省码"
            >
              <a-input
                placeholder="请输入省码"
                v-decorator="['provinceNo',{rules: [{ required: true, message: '请输入省码'}]}]"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="市"
            >
              <a-select placeholder="请选择" v-decorator="['cityId',{rules: [{ required: true, message: '请输入市'}]}]" @change="selectCity">
                <a-select-option :key="i.areaId" v-for="i in cityOpts">{{i.areaName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="市码"
            >
              <a-input
                placeholder="请输入市码"
                v-decorator="['cityNo',{rules: [{ required: true, message: '请输入市码'}]}]"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="区"
            >
              <a-select placeholder="请选择" v-decorator="['areaId',{rules: [{ required: true, message: '请输入区'}]}]">
                <a-select-option :key="i.areaId" v-for="i in areaOpts">{{i.areaName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="区码"
            >
              <a-input
                placeholder="请输入区码"
                v-decorator="['areaNo',{rules: [{ required: true, message: '请输入区码'}]}]"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="流水号位数"
            >
              <a-input-number :min="1" placeholder="请输入流水号位数" style="width: 100%" v-decorator="['bitDigit', {rules: [{ required: true, message: '请输入流水号位数' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="流水码最大值"
            >
              <a-input-number :min="1" placeholder="请输入流水码最大值" style="width: 100%" v-decorator="['maxCount', {rules: [{ required: true, message: '请输入流水码最大值' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="日期格式化"
            >
              <a-select placeholder="请选择日期格式化" v-decorator="['formatDate',{rules: [{ required: true, message: '请选择日期格式化'}]}]">
                <a-select-option value="yyyyMMdd">年月日</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { mapGetters } from 'vuex'
import { getSerialNumberById, updateSerialNumber } from '@/api/basic/serial'
import { listAreaByParentId } from '@/api/basic/area'

export default {
  name: 'SerialEdit',
  data () {
    return {
      labelCol: {
        span: 6
      },
      wrapperCol: {
        span: 18
      },
      form: this.$form.createForm(this),
      serialId: '',
      loading: false,
      localVisible: false,
      provinceOpts: [],
      cityOpts: [],
      areaOpts: []
    }
  },
  computed: {
    ...mapGetters(['serialTypeOpts'])
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
    },
    selectProvince (value) {
      const { form } = this
      form.setFieldsValue({cityId: '', areaId: ''})
      this.loadCity(value)
    },
    selectCity (value) {
      const { form } = this
      form.setFieldsValue({areaId: ''})
      this.loadArea(value)
    },
    loadProvince () {
      listAreaByParentId('0').then(res => {
        this.provinceOpts = res.data
      }).catch(err => {
        console.log('loadProvince catch ', err)
      })
    },
    loadCity (value) {
      listAreaByParentId(value).then(res => {
        this.cityOpts = res.data
      }).catch(err => {
        console.log('loadCity catch ', err)
      })
    },
    loadArea (value) {
      listAreaByParentId(value).then(res => {
        this.areaOpts = res.data
      }).catch(err => {
        console.log('loadArea catch ', err)
      })
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.serialId = this.serialId
          updateSerialNumber(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `流水号规则修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateSerialNumber catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (serialId) {
      const { form } = this
      getSerialNumberById(serialId).then(res => {
        const formData = pick(res.data, ['serialNo', 'provinceId', 'cityId', 'areaId', 'provinceNo', 'cityNo', 'areaNo', 'formatDate', 'bitDigit', 'maxCount', 'serialType'])
        form.setFieldsValue(formData)
        this.serialId = res.data.serialId

        this.loadProvince()
        this.loadCity(res.data.provinceId)
        this.loadArea(res.data.cityId)
      }).catch(err => {
        console.log('getSerialNumberById catch ', err)
      })
    }
  }
}
</script>
