<template>
  <div>
    <a-modal
      title="Android升级信息编辑"
      style="top: 100px;"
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
              label="版本名称"
            >
              <a-input
                placeholder="请输入版本名称"
                v-decorator="['name',{rules: [{ required: true, message: '请输入版本名称'}]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="版本号序"
            >
              <a-input
                placeholder="请输入版本号"
                v-decorator="['number',{rules: [{ required: true, message: '请输入版本序号'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="应用类型"
            >
              <a-select v-decorator="['type', {rules: [{ required: true, message: '请选择应用类型' }]}]" placeholder="请选择应用类型">
                <a-select-option value="1">司机端</a-select-option>
                <a-select-option value="2">货主端</a-select-option>
                <a-select-option value="3">专线端</a-select-option>
                <a-select-option value="4">内部端</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="强制更新"
            >
              <a-select v-decorator="['isForce', {rules: [{ required: true, message: '请选择强制更新' }]}]" placeholder="请选择强制更新">
                <a-select-option value="1">是</a-select-option>
                <a-select-option value="0">否</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="版本描述"
            >
              <a-textarea rows="5" v-decorator="['descr', {rules: [{ required: true, message: '请输入版本描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <upload-in-form
              prop="attach"
              label="APP上传"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['apk']"
              :maxFileNum="1"
              :maxFileSize="104857600"
              required
            />
          </a-col>
        </a-row>
      </a-form>
    </a-modal>

  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getAndroidUpgradeById, updateAndroidUpgrade } from '@/api/basic/androidupgrade'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'AxisEdit',
  components: {
    UploadInForm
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
      upgradeId: '',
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
          values.upgradeId = this.upgradeId
          if (typeof values.attach === 'object') {
            values.attach = attachsToString(values.attach)
          }
          updateAndroidUpgrade(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车辆轴数修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateAndroidUpgrade catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (upgradeId) {
      const { form } = this
      getAndroidUpgradeById(upgradeId).then(res => {
        if (typeof res.data.attach == 'string') {
          res.data.attach = attachsToJson(res.data.attach)
        }
        const formData = pick(res.data, ['name', 'number', 'descr', 'isForce', 'attach', 'type'])
        form.setFieldsValue(formData)
        this.upgradeId = res.data.upgradeId
      }).catch(err => {
        console.log('getAndroidUpgradeById catch ', err)
      })
    }
  }
}
</script>
