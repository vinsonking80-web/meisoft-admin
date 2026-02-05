<template>
  <div>
    <a-modal
      title="专线用户档案编辑"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <carrier-select-form
              label="专线公司"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              :syncValue="syncValue"
              requiredMessages="请输入专线公司"
              required
            />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="登录账号"
            >
              <a-input
                placeholder="请输入登录账号"
                v-decorator="[
              'loginName',
              {rules: [{ required: true, message: '请输入登录账号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="登录密码"
            >
              <a-input-password
                placeholder="请输入登录密码"
                v-decorator="[
                  'password',
                  {rules: [{ required: true, message: '请输入登录密码'}]}
                ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="真实姓名"
            >
              <a-input
                placeholder="请输入真实姓名"
                v-decorator="[
              'staffName',
              {rules: [{ required: true, message: '请输入真实姓名'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系电话"
            >
              <a-input
                placeholder="请输入联系电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入联系电话'}, { validator: validatorPhone}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="职务"
            >
              <a-input
                placeholder="请输入职务"
                v-decorator="[
              'jobName',
              {rules: [{ required: true, message: '请输入职务'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
    <a-card class="card" title="(一) 身份证照片" :bordered="false">
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <upload-in-form
            prop="identitylicenseOneimg"
            label="正面"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
          />
        </a-col>
        <a-col :span="12">
          <upload-in-form
            prop="identitylicenseTwoimg"
            label="反面"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
          />
        </a-col>
      </a-row >
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="身份证号"
          >
            <a-input
              placeholder="请输入身份证号"
              v-decorator="[
                'identitylicenseNo',
                {rules: [{ required: false, message: '请输入身份证号'}]}
              ]" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="开始时间"
          >
            <a-date-picker
              style="width: 100%"
              placeholder="请选择开始时间"
              v-decorator="['identitylicenseFromtime', {rules: [{ required: false, message: '请选择开始时间' }]}]"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="截止时间"
          >
            <a-date-picker
              style="width: 100%"
              placeholder="请选择截止时间"
              v-decorator="['identitylicenseTotime', {rules: [{ required: false, message: '请选择截止时间' }]}]"
            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-card>

    <a-card class="card" title="(二) 个人照片" :bordered="false">
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <upload-in-form
            prop="avatar"
            label="正面"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
          />
        </a-col>
      </a-row >
    </a-card>
    </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import moment from 'moment'
import CarrierSelectForm from "@/views/components/carrier/CarrierSelectForm"
import { getCarrierstaffById, updateCarrierstaff } from '@/api/basic/carrierstaff'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'
import { validatorPhone } from '@/utils/validator'
import { mapGetters } from 'vuex'

export default {
  name: 'CarrierstaffEdit',
  components: {
    UploadInForm,
    CarrierSelectForm
  },
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      staffId: '',
      syncValue: []
    }
  },
  computed: {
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
          if (typeof values.identitylicenseOneimg === 'object') {
              values.identitylicenseOneimg = attachsToString(values.identitylicenseOneimg)
          }
          if (typeof values.identitylicenseTwoimg === 'object') {
              values.identitylicenseTwoimg = attachsToString(values.identitylicenseTwoimg)
          }
          if (typeof values.avatar === 'object') {
              values.avatar = attachsToString(values.avatar)
          }
          values.staffId = this.staffId
          updateCarrierstaff(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `员工档案修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCarrierstaff catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (staffId) {
      const { form } = this
      getCarrierstaffById(staffId).then(res => {
        if (typeof res.data.identitylicenseOneimg === 'string') {
          res.data.identitylicenseOneimg = attachsToJson(res.data.identitylicenseOneimg)
        }
        if (typeof res.data.identitylicenseTwoimg === 'string') {
          res.data.identitylicenseTwoimg = attachsToJson(res.data.identitylicenseTwoimg)
        }
        if (typeof res.data.avatar == 'string') {
          res.data.avatar = attachsToJson(res.data.avatar)
        }
        const formData = pick(res.data, ['carrierId', 'staffName', 'mobile','jobName','loginName', 'password', 'identitylicenseNo', 'identitylicenseOneimg', 'identitylicenseTwoimg','avatar'])
        if (res.data.identitylicenseFromtime) {
          formData.identitylicenseFromtime = new moment(res.data.identitylicenseFromtime)
        }
        if (res.data.identitylicenseTotime) {
          formData.identitylicenseTotime = new moment(res.data.identitylicenseTotime)
        }
        form.setFieldsValue(formData)
        this.staffId = res.data.staffId

        this.syncValue = [{text: res.data.carrierName, value: res.data.carrierId }]
      }).catch(err => {
        console.log('getCarrierstaffById catch ', err)
      })
    },
    validatorPhone: validatorPhone
  }
}
</script>
