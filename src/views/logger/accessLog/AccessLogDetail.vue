<template>
  <div>
    <a-card class="card" title="访问日志信息" :bordered="false">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="登录名">
              {{ loginName }}
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="姓名">
              {{ userName }}
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="客户端"
            >
              {{ serviceId }}
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="访问地址"
            >
              {{ targetAddress }}
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="访问IP"
            >
              {{ ipAddress }}
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="操作系统"
            >
              {{ os }}
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="浏览器"
            >
              {{ browser }}
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="版本号"
            >
              {{ browserVersion }}
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="平台"
            >
              {{ platform }}
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="访问时间"
            >
              {{ accessTime }}
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <vue-json-editor v-model="targetParam" mode="code" :show-btns="false" :modes="['tree', 'code', 'form', 'text', 'view']" lang="zh"/>
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getServiceAccessLogById } from '@/api/logger/accesslog'
import vueJsonEditor from 'vue-json-editor'

export default {
  name: 'AccessLogDetail',
  mixins: [mixin, mixinDevice],
  components: {
    FooterToolBar,
    vueJsonEditor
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
      targetParam: {},
      serviceId: '',
      accessTime: '',
      targetAddress: '',
      sourceIp: '',
      browser: '',
      browserVersion: '',
      os: '',
      platform: '',
      loginName: '',
      userName: '',
      country: '',
      province: '',
      city: '',
      isp: '',
      ipAddress: ''
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadEditInfo()
    })
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    loadEditInfo () {
      const { logId } = this.$route.query;
      getServiceAccessLogById(logId).then(res => {
        this.targetParam = JSON.parse(res.data.targetParam)
        this.serviceId = res.data.serviceId
        this.accessTime = res.data.accessTime
        this.targetAddress = res.data.targetAddress
        this.sourceIp = res.data.sourceIp
        this.browser = res.data.browser
        this.browserVersion = res.data.browserVersion
        this.os = res.data.os
        this.platform = res.data.platform
        this.loginName = res.data.loginName
        this.userName = res.data.userName
        this.country = res.data.country
        this.province = res.data.province
        this.city = res.data.city
        this.isp = res.data.isp
        if (res.data.city) {
          this.ipAddress = `${res.data.sourceIp}(${res.data.country}${res.data.province}${res.data.city}${res.data.isp})`
        } else {
          this.ipAddress = res.data.sourceIp
        }
      }).catch(err => {
        console.log('getServiceAccessLogById catch ', err)
      })
    }
  }
}
</script>
<style>
  textarea.jsoneditor-text, .ace-jsoneditor {
    min-height: 500px;
  }
</style>