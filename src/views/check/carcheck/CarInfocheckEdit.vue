<template>
  <div>
    <a-modal
      title="车辆档案审核"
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
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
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
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车牌颜色"
            >
              <a-select v-decorator="['colorId', {rules: [{ required: true, message: '请选择车牌颜色' }]}]" placeholder="请选择车牌颜色">
                <a-select-option v-for="colorss in colors" :key="colorss.colorId">{{colorss.colorName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车型"
            >
              <a-select v-decorator="['carTypeId', {rules: [{ required: true, message: '请选择车型' }]}]" placeholder="请选择车型">
                <a-select-option v-for="carType in carTypes" :key="carType.typeId">{{carType.typeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车长"
            >
              <a-select v-decorator="['carLengthId', {rules: [{ required: true, message: '请选择车长' }]}]" placeholder="请选择车长">
                <a-select-option v-for="carLength in carLengths" :key="carLength.lengthId">{{carLength.lengthName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="载重"
            >
              <a-input-number
                style="width: 100%"
                :min="0"
                :max="999999"
                :precision="4"
                :step="0.0001"
                placeholder="请输入载重"
                v-decorator="[
              'weight',
              {rules: [{ required: true, message: '请输入载重'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车辆品牌"
            >
              <a-select v-decorator="['brandId', {rules: [{ required: true, message: '请选择车辆品牌' }]}]" placeholder="请选择车辆品牌">
                <a-select-option v-for="brand in brands" :key="brand.brandId">{{brand.brandName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车辆识别代码"
            >
              <a-input
                placeholder="请输入车辆识别代码"
                v-decorator="[
              'identificationNo',
              {rules: [{ required: true, message: '请输入车辆识别代码'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="发动机"
            >
              <a-select v-decorator="['engineId', {rules: [{ required: true, message: '请选择发动机' }]}]" placeholder="请选择发动机">
                <a-select-option v-for="engine in engines" :key="engine.engineId">{{engine.engineName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="发动机号"
            >
              <a-input
                placeholder="请输入发动机号"
                v-decorator="[
              'engineNo',
              {rules: [{ required: true, message: '请输入发动机号'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="拖挂轮轴"
            >
              <a-select v-decorator="['axleId', {rules: [{ required: true, message: '请选择拖挂轮轴' }]}]" placeholder="请选择拖挂轮轴">
                <a-select-option v-for="axle in axles" :key="axle.axleId">{{axle.axleName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车辆轴数"
            >
              <a-select v-decorator="['axisId', {rules: [{ required: true, message: '请选择车辆轴数' }]}]" placeholder="请选择车辆轴数">
                <a-select-option v-for="axis in axiss" :key="axis.axisId">{{axis.axisName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="尾板承重"
            >
              <a-select v-decorator="['pygidiumId', {rules: [{ required: true, message: '请选择尾板承重' }]}]" placeholder="请选择尾板承重">
                <a-select-option v-for="axis in pygidium" :key="axis.pygidiumId">{{axis.pygidiumName}}</a-select-option>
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
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>

      <a-card class="card" title="(一) 行驶证照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="vehiclelicenseOneimg"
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
              prop="vehiclelicenseTwoimg"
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
              label="行驶证号"
            >
              <a-input
                placeholder="请输入行驶证号"
                v-decorator="[
                'vehiclelicenseNo',
                {rules: [{ required: true, message: '请输入行驶证号'}]}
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
                v-decorator="['vehiclelicenseFromtime', {rules: [{ required: true, message: '请选择开始时间' }]}]"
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
                v-decorator="['vehiclelicenseTotime', {rules: [{ required: true, message: '请选择截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>

      <a-card class="card" title="(二) 营运证照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="operationlicenseOneimg"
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
              prop="operationlicenseTwoimg"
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
              label="营运证号"
            >
              <a-input
                placeholder="请输入营运证号"
                v-decorator="[
                'operationlicenseNo',
                {rules: [{ required: true, message: '请输入营运证号'}]}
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
                v-decorator="['operationlicenseFromtime', {rules: [{ required: true, message: '请选择开始时间' }]}]"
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
                v-decorator="['operationlicenseTotime', {rules: [{ required: true, message: '请选择截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>

      <a-card class="card" title="(三) 保险单照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="insurancepolicyOneimg"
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
              prop="insurancepolicyTwoimg"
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
              label="保险单号"
            >
              <a-input
                placeholder="请输入保险单号"
                v-decorator="[
                'insurancepolicyNo',
                {rules: [{ required: true, message: '请输入营运证号'}]}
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
                v-decorator="['insurancepolicyFromtime', {rules: [{ required: true, message: '请选择开始时间' }]}]"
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
                v-decorator="['insurancepolicyTotime', {rules: [{ required: true, message: '请选择截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>

      <a-card class="card" title="(四) 其他证件照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="otherlicenseOneimg"
              label="正面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="otherlicenseTwoimg"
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
              label="其他证件号"
            >
              <a-input
                placeholder="请输入其他证件号"
                v-decorator="[
                'otherlicenseNo',
                {rules: [{ required: false, message: '请输入其他证件号'}]}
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
                v-decorator="['otherlicenseFromtime', {rules: [{ required: false, message: '请选择开始时间' }]}]"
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
                v-decorator="['otherlicenseTotime', {rules: [{ required: false, message: '请选择截止时间' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-card>
      <a-card class="card" title="(五) 车辆车身照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="carFaceimg"
              label="车前照片"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
              required
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="carBackimg"
              label="车后照片"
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
            <upload-in-form
              prop="carLeftimg"
              label="左侧照片"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
              required
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="carRightimg"
              label="右侧照片"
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
import moment from 'moment'
import pick from 'lodash.pick'
import { getCarById, checkPassCar,checkBackCar } from '@/api/basic/carinfo'
import { listCarcolorAll } from '@/api/basic/carcolor'
import { listCarTypeAll } from '@/api/basic/cartype'
import { listCarLengthAll } from '@/api/basic/carlength'
import { listBrandAll } from '@/api/basic/brand'
import { listEngineAll } from '@/api/basic/engine'
import { listAxisAll } from '@/api/basic/axis'
import { listAxleAll } from '@/api/basic/axle'
import { listPygidiumAll } from '@/api/basic/pygidium'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'CarInfoEdit',
  components: {
    UploadInForm
  },
  data () {
    return {
      labelCol: {
        span: 7
      },
      wrapperCol: {
        span: 17
      },
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      carId: '',
      colors: [],
      carTypes: [],
      carLengths: [],
      brands: [],
      engines: [],
      axiss: [],
      axles: []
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
    handlePass () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          if (typeof values.vehiclelicenseOneimg === 'object') {
              values.vehiclelicenseOneimg = attachsToString(values.vehiclelicenseOneimg)
          }
          if (typeof values.vehiclelicenseTwoimg === 'object') {
              values.vehiclelicenseTwoimg = attachsToString(values.vehiclelicenseTwoimg)
          }
          if (typeof values.operationlicenseOneimg === 'object') {
              values.operationlicenseOneimg = attachsToString(values.operationlicenseOneimg)
          }
          if (typeof values.operationlicenseTwoimg === 'object') {
              values.operationlicenseTwoimg = attachsToString(values.operationlicenseTwoimg)
          }
          if (typeof values.insurancepolicyOneimg === 'object') {
              values.insurancepolicyOneimg = attachsToString(values.insurancepolicyOneimg)
          }
          if (typeof values.insurancepolicyTwoimg === 'object') {
              values.insurancepolicyTwoimg = attachsToString(values.insurancepolicyTwoimg)
          }
          if (typeof values.otherlicenseOneimg === 'object') {
              values.otherlicenseOneimg = attachsToString(values.otherlicenseOneimg)
          }
          if (typeof values.otherlicenseTwoimg === 'object') {
              values.otherlicenseTwoimg = attachsToString(values.otherlicenseTwoimg)
          }
          if (typeof values.carFaceimg === 'object') {
              values.carFaceimg = attachsToString(values.carFaceimg)
          }
          if (typeof values.carBackimg === 'object') {
              values.carBackimg = attachsToString(values.carBackimg)
          }
          if (typeof values.carLeftimg === 'object') {
              values.carLeftimg = attachsToString(values.carLeftimg)
          }
          if (typeof values.carRightimg === 'object') {
              values.carRightimg = attachsToString(values.carRightimg)
          }
          checkPassCar(Object.assign({carId: this.carId}, values)).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车辆档案审核成功`
            })
            this.close()
          }).catch(err => {
            console.log('checkPassCar catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleBack () {
      this.loading = true
      checkBackCar({ carId: this.carId}).then(res => {
        this.$notification.success({
          message: '成功',
          description: `车辆档案打回成功`
        })
        this.close()
      }).catch(err => {
        console.log('checkBackCar catch ', err)
      }).finally(() => {
        this.loading = false
      })
    },
    loadEditInfo (carId) {
      const { form } = this
      getCarById(carId).then(res => {
        if (typeof res.data.vehiclelicenseOneimg === 'string') {
          res.data.vehiclelicenseOneimg = attachsToJson(res.data.vehiclelicenseOneimg)
        }
        if (typeof res.data.vehiclelicenseTwoimg === 'string') {
          res.data.vehiclelicenseTwoimg = attachsToJson(res.data.vehiclelicenseTwoimg)
        }
        if (typeof res.data.operationlicenseOneimg === 'string') {
          res.data.operationlicenseOneimg = attachsToJson(res.data.operationlicenseOneimg)
        }
        if (typeof res.data.operationlicenseTwoimg === 'string') {
          res.data.operationlicenseTwoimg = attachsToJson(res.data.operationlicenseTwoimg)
        }
        if (typeof res.data.insurancepolicyOneimg === 'string') {
          res.data.insurancepolicyOneimg = attachsToJson(res.data.insurancepolicyOneimg)
        }
        if (typeof res.data.insurancepolicyTwoimg === 'string') {
          res.data.insurancepolicyTwoimg = attachsToJson(res.data.insurancepolicyTwoimg)
        }
        if (typeof res.data.otherlicenseOneimg === 'string') {
          res.data.otherlicenseOneimg = attachsToJson(res.data.otherlicenseOneimg)
        }
        if (typeof res.data.otherlicenseTwoimg === 'string') {
          res.data.otherlicenseTwoimg = attachsToJson(res.data.otherlicenseTwoimg)
        }
        if (typeof res.data.carFaceimg === 'string') {
          res.data.carFaceimg = attachsToJson(res.data.carFaceimg)
        }
        if (typeof res.data.carBackimg === 'string') {
          res.data.carBackimg = attachsToJson(res.data.carBackimg)
        }
        if (typeof res.data.carLeftimg === 'string') {
          res.data.carLeftimg = attachsToJson(res.data.carLeftimg)
        }
        if (typeof res.data.carRightimg === 'string') {
          res.data.carRightimg = attachsToJson(res.data.carRightimg)
        }

        const formData = pick(res.data, ['carNo', 'colorId','typeId', 'lengthId', 'weight', 'brandId', 'identificationNo', 'engineId', 'engineNo', 'axleId', 'axisId','pygidiumId','descr','vehiclelicenseOneimg','vehiclelicenseTwoimg','vehiclelicenseNo','operationlicenseOneimg','operationlicenseTwoimg','operationlicenseNo','insurancepolicyOneimg','insurancepolicyTwoimg','insurancepolicyNo','otherlicenseOneimg','otherlicenseTwoimg','otherlicenseNo','carFaceimg','carBackimg','carLeftimg','carRightimg'])
        formData.vehiclelicenseFromtime = new moment(res.data.vehiclelicenseFromtime)
        formData.vehiclelicenseTotime = new moment(res.data.vehiclelicenseTotime)
        formData.operationlicenseFromtime = new moment(res.data.operationlicenseFromtime)
        formData.operationlicenseTotime = new moment(res.data.operationlicenseTotime)
        formData.insurancepolicyFromtime = new moment(res.data.insurancepolicyFromtime)
        formData.insurancepolicyTotime = new moment(res.data.insurancepolicyTotime)
        formData.otherlicenseFromtime = new moment(res.data.otherlicenseFromtime)
        formData.otherlicenseTotime = new moment(res.data.otherlicenseTotime)

        form.setFieldsValue(formData)
        this.carId = res.data.carId
        this.driverId = res.data.driverId

        this.loadBasicData()
      }).catch(err => {
        console.log('getCarById catch ', err)
      })
    },
    loadBasicData () {
      listCarcolorAll().then(res => {
        this.colors = res.data
      }).catch(err => {
        console.log('listCarcolorAll catch ', err)
      })

      listCarTypeAll().then(res => {
        this.carTypes = res.data
      }).catch(err => {
        console.log('listCarTypeAll catch ', err)
      })

      listCarLengthAll().then(res => {
        this.carLengths = res.data
      }).catch(err => {
        console.log('listCarLengthAll catch ', err)
      })

      listBrandAll().then(res => {
        this.brands = res.data
      }).catch(err => {
        console.log('listBrandAll catch ', err)
      })

      listEngineAll().then(res => {
        this.engines = res.data
      }).catch(err => {
        console.log('listEngineAll catch ', err)
      })

      listAxisAll().then(res => {
        this.axiss = res.data
      }).catch(err => {
        console.log('listAxisAll catch ', err)
      })

      listAxleAll().then(res => {
        this.axles = res.data
      }).catch(err => {
        console.log('listAxleAll catch ', err)
      })

      listPygidiumAll().then(res => {
        this.pygidium = res.data
      }).catch(err => {
        console.log('listPygidiumAll catch ', err)
      })
    }
  }
}
</script>
