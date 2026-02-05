<template>
  <div>
    <a-modal
      title="合同编辑"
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
              label="合同类型"
            >
              <a-select v-decorator="['contracttypeId', {rules: [{ required: true, message: '请选择合同类型' }]}]" placeholder="请选择合同类型">
                <a-select-option v-for="contracttype in contractTypeData" :key="contracttype.contracttypeId">{{contracttype.contracttypeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="合同编号"
            >
              <a-input
                placeholder="请输入合同编号"
                v-decorator="[
              'contractNo',
              {rules: [{ required: true, message: '请输入合同编号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="合同名称"
            >
              <a-input
                placeholder="请输入合同名称"
                v-decorator="[
              'contractName',
              {rules: [{ required: true, message: '请输入合同名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="有效开始日期"
            >
              <a-date-picker
                style="width: 100%"
                placeholder="请选择有效开始日期"
                v-decorator="['fromTime', {rules: [{ required: true, message: '请选择有效开始日期' }]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="有效截止日期"
            >
              <a-date-picker
                style="width: 100%"
                placeholder="请选择有效截止日期"
                v-decorator="['toTime', {rules: [{ required: true, message: '请选择有效截止日期' }]}]"
              />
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
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="attach"
              label="合同文件"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png', 'pdf', 'docx', 'doc']"
              :maxFileNum="10"
            />
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-modal>

  </div>
</template>

<script>
import { getContractById, updateContract } from '@/api/contract/othercontract'
import { listContracttypeAll } from '@/api/basic/contracttype'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson, pick } from '@/utils/util'
import moment from 'moment'

export default {
  name: 'OthercontractEdit',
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
      loading: false,
      localVisible: false,
      contractId: '',
      contractTypeData: []
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
      this.loadBasicData()
    },
    handleOk() {
      const {form: {validateFields}} = this
      validateFields((err, values) => {
        if (!err) {
          if (typeof values.attach === 'object') {
            values.attach = attachsToString(values.attach)
          }
          this.loading = true
          values.contractId = this.contractId
          updateContract(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `其他合同修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateContract catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(contractId) {
      const {form} = this
      getContractById(contractId).then(res => {
        if (typeof res.data.attach == 'string') {
          res.data.attach = attachsToJson(res.data.attach)
        }
        const formData = pick(res.data, ['contracttypeId', 'contractNo', 'contractName', 'attach', 'descr'])
        formData.fromTime = new moment(res.data.fromTime)
        formData.toTime = new moment(res.data.toTime)
        form.setFieldsValue(formData)
        this.contractId = res.data.contractId

        this.listContracttypeAll()
      }).catch(err => {
        console.log('getContractById catch ', err)
      })
    },
    loadBasicData() {
      listContracttypeAll().then(res => {
        this.contractTypeData = res.data
      }).catch(err => {
        console.log('listContracttypeAll catch ', err)
      })
    }
  }
}
</script>
