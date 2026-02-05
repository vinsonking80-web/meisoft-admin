<template>
  <div>
    <a-modal
      title="专线档案审核"
      :width="800"
      :destroyOnClose="true"
      v-model="localVisible">
      <template slot="footer">
        <a-button @click="localVisible = false">取消</a-button>
        <a-button type="primary" :loading="loading" @click="handlePass">通过</a-button>
        <a-button type="danger" :loading="loading" @click="handleBack">打回</a-button>
      </template>
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <park-select-form
              label="物流园区"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              :syncValue="syncValue"
              requiredMessages="请输入物流园区"
              required
            />
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="企业名称"
            >
              <a-input
                placeholder="请输入企业名称"
                v-decorator="[
              'carrierName',
              {rules: [{ required: true, message: '请输入企业名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系人"
            >
              <a-input
                placeholder="请输入联系人"
                v-decorator="[
              'rexman',
              {rules: [{ required: true, message: '请输入联系人'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系电话"
            >
              <a-input
                placeholder="请输入电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="直达线路"
          >
            <a-input
              placeholder="请输入直达线路"
              v-decorator="[
              'directLine',
              {rules: [{ required: true, message: '请输入直达线路'}]}
            ]" />
          </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="所在城市"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onAreaChange"
                placeholder="请选择城市"
                v-decorator="['cityArea',{rules: [{ required: true, message: '请选择城市'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="详细地址"
            >
              <a-input
                placeholder="请输入详细地址"
                v-decorator="[
              'address',
              {rules: [{ required: true, message: '请输入详细地址'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12"></a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="公司介绍"
            >
              <a-input
                placeholder="请输入公司介绍"
                v-decorator="[
              'descr',
              {rules: [{ required: true, message: '请输入公司移动OA网址'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12"></a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="logoAttachs"
              label="公司LOGO"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="permitAttachs"
              label="营业执照"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <upload-in-form
              prop="displayAttachs"
              label="公司展示"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="10"
            />
          </a-col>
        </a-row>

      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { getCarrierById, checkPassCarrier,checkBackCarrier } from '@/api/basic/carrier'
import { listAreaTree } from '@/api/basic/area'
import ParkSelectForm from "@/views/components/park/ParkSelectForm"
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson, pick } from '@/utils/util'

export default {
  name: 'CarriercheckEdit',
  components: {
    ParkSelectForm,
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
      carrierId: '',
      areaTreeData: [],
      provinceId: '',
      cityId: '',
      areaId: '',
      syncValue: []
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
      this.loadBasicData()
    },
    handlePass () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          if (typeof values.logoAttachs === 'object') {
            values.logoAttachs = attachsToString(values.logoAttachs)
          }
          if (typeof values.permitAttachs === 'object') {
            values.permitAttachs = attachsToString(values.permitAttachs)
          }
          if (typeof values.displayAttachs === 'object') {
            values.displayAttachs = attachsToString(values.displayAttachs)
          }
          this.loading = true
          values.provinceId = this.provinceId
          values.cityId = this.cityId
          values.areaId = this.areaId

          checkPassCarrier(Object.assign({ carrierId: this.carrierId}, values)).then(res => {
            this.$notification.success({
              message: '成功',
              description: `企业档案审核成功`
            })
            this.close()
          }).catch(err => {
            console.log('checkPassCarrier catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleBack () {
      this.loading = true
      checkBackCarrier({ carrierId: this.carrierId}).then(res => {
        this.$notification.success({
          message: '成功',
          description: `企业档案打回成功`
        })
        this.close()
      }).catch(err => {
        console.log('checkBackCarrier catch ', err)
      }).finally(() => {
        this.loading = false
      })
    },
    loadEditInfo (carrierId) {
      const { form } = this
      getCarrierById(carrierId).then(res => {
        if (typeof res.data.logoAttachs == 'string') {
          res.data.logoAttachs = attachsToJson(res.data.logoAttachs)
        }
        if (typeof res.data.permitAttachs == 'string') {
          res.data.permitAttachs = attachsToJson(res.data.permitAttachs)
        }
        if (typeof res.data.displayAttachs == 'string') {
          res.data.displayAttachs = attachsToJson(res.data.displayAttachs)
        }
        const formData = pick(res.data, ['parkId','carrierName', 'rexman', 'mobile', 'address','directLine','descr', 'logoAttachs','permitAttachs','displayAttachs'])
        formData.cityArea = [res.data.provinceId, res.data.cityId, res.data.areaId]
        form.setFieldsValue(formData)

        this.provinceId = res.data.provinceId
        this.cityId = res.data.cityId
        this.areaId = res.data.areaId
        this.carrierId = res.data.carrierId

        this.syncValue = [{text: res.data.parkName, value: res.data.parkId }]
      }).catch(err => {
        console.log('getCarrierById catch ', err)
      })
    },
    loadBasicData() {
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })
    },
    onAreaChange(value) {
      value.forEach((val, index) => {
        if (0 === index) {
          this.provinceId = val
        } else if (1 === index) {
          this.cityId = val
        } else {
          this.areaId = val
        }
      })
    }
  }
}
</script>
