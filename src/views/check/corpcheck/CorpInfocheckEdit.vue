<template>
  <div>
    <a-modal
      title="货主档案审核"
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
import { getCorpById, checkPassCorp,checkBackCorp } from '@/api/basic/corpinfo'
import { listAreaTree } from '@/api/basic/area'
import { listCorpTypeAll } from '@/api/basic/corptype'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson, pick } from '@/utils/util'

export default {
  name: 'CorpInfoEdit',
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
      corpId: '',
      corpTypeData: [],
      areaTreeData: []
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

          checkPassCorp(Object.assign({ corpId: this.corpId}, values)).then(res => {
            this.$notification.success({
              message: '成功',
              description: `企业档案审核成功`
            })
            this.close()
          }).catch(err => {
            console.log('checkPassCorp catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleBack () {
      this.loading = true
      checkBackCorp({ corpId: this.corpId}).then(res => {
        this.$notification.success({
          message: '成功',
          description: `企业档案打回成功`
        })
        this.close()
      }).catch(err => {
        console.log('checkBackCorp catch ', err)
      }).finally(() => {
        this.loading = false
      })
    },
    loadEditInfo (corpId) {
      const { form } = this
      getCorpById(corpId).then(res => {
        if (typeof res.data.logoAttachs == 'string') {
          res.data.logoAttachs = attachsToJson(res.data.logoAttachs)
        }
        if (typeof res.data.permitAttachs == 'string') {
          res.data.permitAttachs = attachsToJson(res.data.permitAttachs)
        }
        if (typeof res.data.displayAttachs == 'string') {
          res.data.displayAttachs = attachsToJson(res.data.displayAttachs)
        }
        const formData = pick(res.data, ['corpName','typeId', 'rexman','mobile', 'address','descr','logoAttachs','permitAttachs', 'displayAttachs'])
        formData.cityArea = [res.data.provinceId, res.data.cityId, res.data.areaId]
        form.setFieldsValue(formData)
        this.provinceId = res.data.provinceId
        this.cityId = res.data.cityId
        this.areaId = res.data.areaId
        this.corpId = res.data.corpId
      }).catch(err => {
        console.log('getCorpById catch ', err)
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
