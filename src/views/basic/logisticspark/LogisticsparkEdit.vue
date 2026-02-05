<template>
  <div>
    <a-modal
      title="园区编辑"
      style="top: 100px;"
      :width="600"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="园区名称"
            >
              <a-input
                placeholder="请输入园区名称"
                v-decorator="[
              'parkName',
              {rules: [{ required: true, message: '请输入园区名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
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
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系电话"
            >
              <a-input
                placeholder="请输入联系电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入联系电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
        <a-col :span="24">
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
          <a-col :span="24">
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
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="园区介绍"
            >
              <a-input
                placeholder="请输入园区介绍"
                v-decorator="[
              'descr',
              {rules: [{ required: true, message: '请输入园区介绍'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12"></a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <upload-in-form
              prop="avatar"
              label="LOGO图片"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row>

      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getLogisticsparkById, updateLogisticspark } from '@/api/basic/logisticspark'
import { listAreaTree } from '@/api/basic/area'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'LogisticsparkEdit',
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
      parkId: '',
      loading: false,
      localVisible: false,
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
      this.loadBasicData()
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.provinceId = this.provinceId
          values.cityId = this.cityId
          values.areaId = this.areaId

          if (typeof values.avatar === 'object') {
              values.avatar = attachsToString(values.avatar)
          }
          const did = {
            parkId: this.parkId
          }
          const dictJson = Object.assign(did, values);

          updateLogisticspark(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `园区修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateLogisticspark catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (parkId) {
      const { form } = this
      getLogisticsparkById(parkId).then(res => {
        if (typeof res.data.avatar == 'string') {
           res.data.avatar = attachsToJson(res.data.avatar)
        }
        const formData = pick(res.data, ['parkName','rexman','mobile','address','descr','avatar'])
        formData.cityArea = [res.data.provinceId, res.data.cityId, res.data.areaId]

        form.setFieldsValue(formData)

        this.provinceId = res.data.provinceId
        this.cityId = res.data.cityId
        this.areaId = res.data.areaId
        this.parkId = res.data.parkId
      }).catch(err => {
        console.log('getLogisticsparkById catch ', err)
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
