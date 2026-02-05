<template>
  <div>
    <a-card class="card" title="驾驶员档案信息审核" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">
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
                    placeholder="请输入车牌号码"
                    v-decorator="[
              'carNo',
              {rules: [{ required: true, message: '请输入车牌号码'}]}
            ]" />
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
                  label="身份证号"
                >
                  <a-input
                    placeholder="请输入身份证号"
                    v-decorator="[
              'identityCard',
              {rules: [{ required: true, message: '请输入身份证号'}]}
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
          <a-col :span="8">
            <a-row >
              <a-col :span="8">
                <upload-in-form
                  prop="licenseOneimg"
                  label="身份证（正面）"
                  listType="picture-card"
                  pictureSize="small"
                  :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
                  :maxFileNum="1"
                  required
                />
              </a-col>
              </a-row >
              <a-row >
              <a-col :span="8">
                <upload-in-form
                  prop="licenseTwoimg"
                  label="身份证（反面）"
                  listType="picture-card"
                  pictureSize="small"
                  :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
                  :maxFileNum="1"
                  required
                />
              </a-col>
              </a-row >
              <a-row >
              <a-col :span="8">
                <upload-in-form
                  prop="headImg"
                  label="个人照片"
                  listType="picture-card"
                  pictureSize="small"
                  :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
                  :maxFileNum="1"
                  required
                />
              </a-col>
            </a-row>
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">通过确认</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getDriverById, checkPassDriver } from '@/api/basic/driver'
import { listAreaTree } from '@/api/basic/area'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'DrivercheckEdit',
  mixins: [mixin, mixinDevice],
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
          values.driverId = this.driverId
          values.provinceId = this.provinceId
          values.cityId = this.cityId
          values.areaId = this.areaId

          if (typeof values.licenseOneimg === 'object') {
            values.licenseOneimg = attachsToString(values.licenseOneimg)
          }
          if (typeof values.licenseTwoimg === 'object') {
            values.licenseTwoimg = attachsToString(values.licenseTwoimg)
          }
          if (typeof values.headImg === 'object') {
            values.headImg = attachsToString(values.headImg)
          }

          checkPassDriver(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `驾驶员资料审核成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('checkPassDriver catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getDriverById(this.$route.query.driverId).then(res => {
        if (typeof res.data.licenseOneimg == 'string') {
          res.data.licenseOneimg = attachsToJson(res.data.licenseOneimg)
        }
        if (typeof res.data.licenseTwoimg == 'string') {
          res.data.licenseTwoimg = attachsToJson(res.data.licenseTwoimg)
        }
        if (typeof res.data.headImg == 'string') {
          res.data.headImg = attachsToJson(res.data.headImg)
        }

        const formData = pick(res.data, ['carNo', 'driverName', 'mobile', 'identityCard', 'address', 'licenseOneimg', 'licenseTwoimg', 'headImg'])
        formData.driverArea = [res.data.provinceId, res.data.cityId, res.data.areaId]
        form.setFieldsValue(formData)
        this.provinceId = res.data.provinceId
        this.cityId = res.data.cityId
        this.areaId = res.data.areaId
        this.driverId = res.data.driverId
      }).catch(err => {
        console.log('getDriverById catch ', err)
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
