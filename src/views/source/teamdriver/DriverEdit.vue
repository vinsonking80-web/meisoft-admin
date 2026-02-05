<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
      <a-card class="card" title="驾驶员档案信息" :bordered="false">
          <a-row class="form-row">
            <a-col :span="16">
              <a-row >
                <a-col >
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="车牌号码"
                  >
                    <a-input-search
                      placeholder="请选择车牌号码"
                      readOnly
                      @search="handleCarSearch"
                      v-decorator="[
                  'carNo',
                  {rules: [{ required: true, message: '请选择车牌号码'}]}]"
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
                    label="手机号码"
                  >
                    <a-input
                      placeholder="请输入手机"
                      v-decorator="[
                'mobile',
                {rules: [{ required: true, message: '请输入手机'}]}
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
      </a-card>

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
              prop="headImg"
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
    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <car-select-list ref="carSelect" @change="handleCarChange"/>
  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getDriverById, updateDriver } from '@/api/basic/driver'
import { listAreaTree } from '@/api/basic/area'
import CarSelectList from "../../components/car/CarSelectList"
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'DriverEdit',
  mixins: [mixin, mixinDevice],
  components: {
    UploadInForm,
    CarSelectList,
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
      carId: '',
      areaTreeData: [],
      provinceId: '',
      cityId: '',
      areaId: ''
    }
  },
  mounted () {
    this.loadBasicData()
    this.loadEditInfo()
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    loadBasicData () {
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.carId = this.carId
          values.driverId = this.driverId
          values.provinceId = this.provinceId
          values.cityId = this.cityId
          values.areaId = this.areaId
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
          if (typeof values.headImg === 'object') {
              values.headImg = attachsToString(values.headImg)
          }
          updateDriver(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `驾驶员资料修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateDriver catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getDriverById(this.$route.query.driverId).then(res => {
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

        formData.identitylicenseFromtime = new moment(res.data.identitylicenseFromtime)
        formData.identitylicenseTotime = new moment(res.data.identitylicenseTotime)
        formData.driverlicenseFromtime = new moment(res.data.driverlicenseFromtime)
        formData.driverlicenseTotime = new moment(res.data.driverlicenseTotime)

        formData.driverArea = [res.data.provinceId, res.data.cityId, res.data.areaId]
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
    handleCarSearch() {
      this.$refs.carSelect.open()
    },
    handleCarChange(selectedRows) {
      this.carId = selectedRows[0].carId
      const { form } = this
      form.setFieldsValue({carNo: selectedRows[0].carNo})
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
