<template>
  <div>
    <a-modal
      title="服务编辑"
      style="top: 50px;"
      :width="800"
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
              label="名称"
            >
              <a-input
                placeholder="请输入名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入名称'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="微服务名称"
            >
              <a-input
                placeholder="请输入微服务名称"
                v-decorator="[
              'microName',
              {rules: [{ required: true, message: '请输入微服务名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="服务名称"
            >
              <a-input
                placeholder="请输入服务名称"
                v-decorator="[
              'serviceName',
              {rules: [{ required: true, message: '请输入服务名称'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="访问地址"
            >
              <a-input
                placeholder="请输入访问地址"
                v-decorator="[
              'accessAddress',
              {rules: [{ required: true, message: '请输入访问地址'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="记录日志"
            >
              <a-select v-decorator="['isRecordAccessLog', {rules: [{ required: true, message: '请选择是否记录日志' }]}]" placeholder="请选择是否记录日志">
                <a-select-option value="0">否</a-select-option>
                <a-select-option value="1">是</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="白名单服务"
            >
              <a-select v-decorator="['isWhite', {rules: [{ required: true, message: '请选择是否白名单服务' }]}]" placeholder="请选择是否白名单服务">
                <a-select-option value="0">否</a-select-option>
                <a-select-option value="1">是</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述"
            >
              <a-textarea rows="4" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getServiceById, updateService } from '@/api/carrier/service'

export default {
  name: 'ServiceEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      serviceId: 0,
      loading: false,
      localVisible: false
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
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const sid = {
            serviceId: this.serviceId
          }
          const serviceJson = Object.assign(sid, values);
          updateService(serviceJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `服务修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateService catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (serviceId) {
      const { form } = this
      getServiceById(serviceId).then(res => {
        const formData = pick(res.data, ['name', 'microName', 'serviceName', 'accessAddress', 'descr'])
        formData.isRecordAccessLog = res.data.isRecordAccessLog.type
        formData.isWhite = res.data.isWhite.type
        this.serviceId = res.data.serviceId
        form.setFieldsValue(formData)
      }).catch(err => {
        console.log('getServiceById catch ', err)
      })
    }
  }
}
</script>
