<template>
  <div>
    <a-modal
      title="驾驶员档案新建"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

          <a-row class="form-row">
            <a-col :span="16">
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="司机姓名"
                  >
                    <a-input
                      placeholder="请输入司机姓名"
                      v-decorator="[
                        'driverName',
                        {rules: [{ required: true, message: '请输入司机姓名'}]}
                      ]" />
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="手机"
                  >
                    <a-input
                      placeholder="请输入手机"
                      v-decorator="[
                        'mobile',
                        {rules: [{ required: true, message: '请输入手机'}, { validator: validatorPhone}]}
                      ]" />
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="密码"
                  >
                    <a-input
                      type="password"
                      placeholder="请输入密码"
                      v-decorator="[
                'password',
                {rules: [{ required: true, message: '请输入密码'}]}
              ]" />
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="所属城市"
                  >
                    <a-cascader
                      :options="areaTreeData"
                      @change="onAreaChange"
                      placeholder="请选择所属城市"
                      v-decorator="['driverArea',{rules: [{ required: true, message: '请选择所属城市'}]}]">
                    </a-cascader>
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="详细地址"
                  >
                    <a-textarea rows="3" v-decorator="['address', {rules: [{ required: false, message: '请输入详细地址' }]}]" />
                  </a-form-item>
                </a-col>
              </a-row>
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
              required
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
              required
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
                {rules: [{ required: true, message: '请输入身份证号'}]}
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
                v-decorator="['identitylicenseFromtime', {rules: [{ required: true, message: '请选择开始时间' }]}]"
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
                v-decorator="['identitylicenseTotime', {rules: [{ required: true, message: '请选择截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>

      <a-card class="card" title="(二) 驾驶证照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="driverlicenseOneimg"
              label="正面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
              required
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="driverlicenseTwoimg"
              label="反面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
              required
            />
          </a-col>
        </a-row >
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="驾驶证号"
            >
              <a-input
                placeholder="请输入驾驶证号"
                v-decorator="[
                'driverlicenseNo',
                {rules: [{ required: true, message: '请输入驾驶证号'}]}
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
                v-decorator="['driverlicenseFromtime', {rules: [{ required: true, message: '请选择开始时间' }]}]"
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
                v-decorator="['driverlicenseTotime', {rules: [{ required: true, message: '请选择截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>

      <a-card class="card" title="(三) 个人照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="avatar"
              label="正面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
              required
            />
          </a-col>
        </a-row >
      </a-card>
    </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveDriver } from '@/api/basic/driver'
import { listAreaTree } from '@/api/basic/area'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString } from '@/utils/util'
import { validatorPhone } from '@/utils/validator'
import md5 from 'md5'

export default {
  name: 'DriverAdd',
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
      areaTreeData: [],
      provinceId: '',
      cityId: '',
      areaId: ''
    }
  },
  methods: {
    validatorPhone: validatorPhone,
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
      this.loadBasicData ()
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.provinceId = this.provinceId
          values.cityId = this.cityId
          values.areaId = this.areaId
          values.password = md5(values.password)
          if (typeof values.identitylicenseOneimg === 'object') {
              values.identitylicenseOneimg = attachsToString(values.identitylicenseOneimg)
          }
          if (typeof values.identitylicenseTwoimg === 'object') {
              values.identitylicenseTwoimg = attachsToString(values.identitylicenseTwoimg)
          }
          if (typeof values.driverlicenseOneimg === 'object') {
              values.driverlicenseOneimg = attachsToString(values.driverlicenseOneimg)
          }
          if (typeof values.driverlicenseTwoimg === 'object') {
              values.driverlicenseTwoimg = attachsToString(values.driverlicenseTwoimg)
          }
          if (typeof values.avatar === 'object') {
              values.avatar = attachsToString(values.avatar)
          }
          saveDriver(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `驾驶员资料保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveDriver catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadBasicData () {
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
