<template>
  <div>
    <a-modal
      title="税率编辑"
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
              label="企业名称"
            >
              <a-input-search
                placeholder="请选择企业"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                'corpName',
                {rules: [{ required: true, message: '请选择企业'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="合同开始时间"
            >
              <a-date-picker
                style="width: 100%"
                placeholder="请选择合同时间"
                v-decorator="['contractfromTime', {rules: [{ required: true, message: '请选择合同时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="合同截止时间"
            >
              <a-date-picker
                style="width: 100%"
                placeholder="请选择合同截止时间"
                v-decorator="['contracttoTime', {rules: [{ required: true, message: '请选择合同截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="税点"
            >
              <a-input-number
                style="width: 100%"
                :min="0"
                :max="99999999"
                :precision="3"
                :step="0.001"
                placeholder="请输入税点"
                v-decorator="[
              'tax',
              {rules: [{ required: true, message: '请输入税点'}]}
            ]" />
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
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
    <corp-select-list ref="corpSelect" @change="handleCorpChange"/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import CorpSelectList from "../../components/corp/CorpSelectList"
import { getSettaxById, updateSettax } from '@/api/tax/settax'

export default {
  name: 'SettaxEdit',
  components: {
    CorpSelectList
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
      corpId: '',
      settaxId:''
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
          values.corpId = this.corpId
          values.settaxId = this.settaxId
          updateSettax(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `税点设置修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateSettax catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (settaxId) {
      const { form } = this
      getSettaxById(settaxId).then(res => {
        const formData = pick(res.data, ['corpName', 'tax', 'descr'])
        formData.contractfromTime = new moment(res.data.contractfromTime)
        formData.contracttoTime = new moment(res.data.contracttoTime)
        form.setFieldsValue(formData)
        this.corpId = res.data.corpId
        this.settaxId = res.data.settaxId
      }).catch(err => {
        console.log('getSettaxById catch ', err)
      })
    },
    handleCorpSearch() {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.corpId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({corpName: selectedRows[0].corpName})
    }
  }
}
</script>
