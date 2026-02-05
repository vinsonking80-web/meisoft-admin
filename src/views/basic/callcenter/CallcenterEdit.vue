<template>
  <div>
    <a-card class="card" title="客服中心信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="姓名"
            >
              <a-input
                placeholder="请输入姓名"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入姓名'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="手机"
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

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="座机"
            >
              <a-input
                placeholder="请输入座机"
                v-decorator="[
              'phone',
              {rules: [{ required: true, message: '请输入座机'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="备注"
            >
              <a-input
                placeholder="请输入备注"
                v-decorator="[
              'descr',
              {rules: [{ required: false, message: '请输入座机'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getCallcenterById, updateCallcenter } from '@/api/basic/callcenter'

export default {
  name: 'CallcenterEdit',
  mixins: [mixin, mixinDevice],
  components: {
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
      callcenterId: '',
      loading: false
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadEditInfo()
    })
  },
  methods: {
    handleGoBack () {
      this.$router.push({ path: '/basic/callcenterlist' })
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const did = {
            callcenterId: this.callcenterId
          }
          const dictJson = Object.assign(did, values);
          updateCallcenter(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `客服中心修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateCallcenter catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getCallcenterById(this.$route.query.callcenterId).then(res => {
        const formData = pick(res.data, ['name','mobile','phone','descr'])
        form.setFieldsValue(formData)
        this.callcenterId = res.data.callcenterId
      }).catch(err => {
        console.log('getCallcenterById catch ', err)
      })
    }
  }
}
</script>
