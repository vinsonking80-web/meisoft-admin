<template>
  <div>
    <a-modal
      title="司机身份证审核"
      :width="800"
      :bodyStyle="{ height:'600px', overflowY: 'auto'}"
      :destroyOnClose="true"
      v-model="localVisible">
      <template slot="footer">
        <a-button @click="localVisible = false">取消</a-button>
        <a-button type="primary" :loading="loading" @click="handlePass">通过</a-button>
        <a-button type="danger" :loading="loading" @click="handleBack">打回</a-button>
      </template>
      <a-form :form="form" class="form">

          <a-row class="form-row">
            <a-col :span="16">
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="车牌号码"
                  >
                    <a-input
                      placeholder="请选择车牌号码"
                      readOnly
                      v-decorator="[
                  'carNo',
                  {rules: [{ required: false, message: '请选择车牌号码'}]}]"
                    />
                  </a-form-item>
                </a-col>
              </a-row>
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
                {rules: [{ required: false, message: '请输入司机姓名'}]}
              ]" />
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="手机号码"
                  >
                    <a-input
                      placeholder="请输入手机"
                      v-decorator="[
                'mobile',
                {rules: [{ required: false, message: '请输入手机'}]}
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
                      v-decorator="['cityArea',{rules: [{ required: false, message: '请选择所属城市'}]}]">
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
                {rules: [{ required: false, message: '请输入驾驶证号'}]}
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
                v-decorator="['driverlicenseFromtime', {rules: [{ required: false, message: '请选择开始时间' }]}]"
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
                v-decorator="['driverlicenseTotime', {rules: [{ required: false, message: '请选择截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>

      <a-card class="card" title="(三) 个人照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="headImg"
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
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { getDriverById, identitycheckPassDriver,identitycheckBackDriver } from '@/api/basic/driver'
import { listAreaTree } from '@/api/basic/area'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'DriveridentitycheckEdit',
  components: {
    UploadInForm,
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
      localVisible: false,
      carId: '',
      areaTreeData: [],
      provinceId: '',
      cityId: '',
      areaId: ''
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
      this.loadBasicData ()
    },
    handlePass () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.driverId = this.driverId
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
          if (typeof values.headImg == 'object') {
            values.headImg = attachsToString(values.headImg)
          }
          identitycheckPassDriver(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `驾驶员身份证审核成功`
            })
            this.close()
          }).catch(err => {
            console.log('identitycheckPassDriver catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleBack () {
      this.loading = true
      identitycheckBackDriver({ driverId: this.driverId}).then(res => {
        this.$notification.success({
          message: '成功',
          description: `驾驶员身份证审核打回成功`
        })
        this.close()
      }).catch(err => {
        console.log('identitycheckBackDriver catch ', err)
      }).finally(() => {
        this.loading = false
      })
    },
    loadEditInfo (driverId) {
      const { form } = this
      getDriverById(driverId).then(res => {
        if (typeof res.data.identitylicenseOneimg === 'string') {
          res.data.identitylicenseOneimg = attachsToJson(res.data.identitylicenseOneimg)
        }
        if (typeof res.data.identitylicenseTwoimg === 'string') {
          res.data.identitylicenseTwoimg = attachsToJson(res.data.identitylicenseTwoimg)
        }
        if (typeof res.data.driverlicenseOneimg === 'string') {
          res.data.driverlicenseOneimg = attachsToJson(res.data.driverlicenseOneimg)
        }
        if (typeof res.data.driverlicenseTwoimg === 'string') {
          res.data.driverlicenseTwoimg = attachsToJson(res.data.driverlicenseTwoimg)
        }
        if (typeof res.data.headImg == 'string') {
          res.data.headImg = attachsToJson(res.data.headImg)
        }

        const formData = pick(res.data, ['carNo', 'driverName', 'mobile', 'identitylicenseNo', 'driverlicenseNo','address', 'identitylicenseOneimg', 'identitylicenseTwoimg', 'driverlicenseOneimg', 'driverlicenseTwoimg','headImg'])

        formData.cityArea = [res.data.provinceId, res.data.cityId, res.data.areaId]

        formData.identitylicenseFromtime = new moment(res.data.identitylicenseFromtime)
        formData.identitylicenseTotime = new moment(res.data.identitylicenseTotime)
        formData.driverlicenseFromtime = new moment(res.data.driverlicenseFromtime)
        formData.driverlicenseTotime = new moment(res.data.driverlicenseTotime)

        form.setFieldsValue(formData)
        this.carId = res.data.carId
        this.provinceId = res.data.provinceId
        this.cityId = res.data.cityId
        this.areaId = res.data.areaId
        this.driverId = res.data.driverId
      }).catch(err => {
        console.log('getDriverById catch ', err)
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
