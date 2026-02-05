<template>
  <div>
    <a-modal
      title="企业信息编辑"
      style="top: 100px;"
      :width="800"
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
              label="企业类型"
            >
              <a-select v-decorator="['typeId', {rules: [{ required: true, message: '请选择企业类型' }]}]" placeholder="请选择企业类型">
                <a-select-option v-for="corpType in corpTypeData" :key="corpType.typeId">{{corpType.typeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="企业名称"
            >
              <a-input
                placeholder="请输入企业名称"
                v-decorator="[
              'corpName',
              {rules: [{ required: true, message: '请输入企业名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <staff-select-form
              label="管理者"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              :syncValue="syncValue"
              requiredMessages="请输入管理者"
              required
            />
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
              label="公司介绍"
            >
              <a-input
                placeholder="请输入公司介绍"
                v-decorator="[
              'descr',
              {rules: [{ required: false, message: '请输入公司介绍'}]}
            ]" />
            </a-form-item>
          </a-col>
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
import { getCorpById, updateCorp } from '@/api/basic/corpinfo'
import { listAreaTree } from '@/api/basic/area'
import { listCorpTypeAll } from '@/api/basic/corptype'
import StaffSelectForm from "@/views/components/staff/StaffSelectForm"
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson, pick } from '@/utils/util'

export default {
  name: 'CorpInfoEdit',
  components: {
    StaffSelectForm,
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
      corpId: '',
      corpTypeData: [],
      areaTreeData: [],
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
    handleOk () {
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

          updateCorp(Object.assign({ corpId: this.corpId}, values)).then(res => {
            this.$notification.success({
              message: '成功',
              description: `企业档案修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCorp catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (corpId) {
      const { form } = this
      getCorpById(corpId).then(res => {
        if (typeof res.data.attachs == 'string') {
            res.data.attachs = attachsToJson(res.data.attachs)
        }
        const formData = pick(res.data, ['corpName','typeId','staffId', 'rexman','mobile', 'address','descr','logoAttachs','permitAttachs', 'displayAttachs'])
        formData.cityArea = [res.data.provinceId, res.data.cityId, res.data.areaId]
        form.setFieldsValue(formData)

        this.provinceId = res.data.provinceId
        this.cityId = res.data.cityId
        this.areaId = res.data.areaId
        this.corpId = res.data.corpId

        this.syncValue = [{text: res.data.staffName, value: res.data.staffId }]
      }).catch(err => {
        console.log('getCorpById catch ', err)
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
    },
    loadBasicData () {
      listCorpTypeAll().then(res => {
        this.corpTypeData = res.data
      }).catch(err => {
        console.log('listCorpTypeAll catch ', err)
      })

      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })
    }
  }
}
</script>
