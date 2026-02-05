<template>
  <div>
    <a-card class="card" title="类型信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="类型名称"
            >
              <a-input
                placeholder="请输入类型名称"
                v-decorator="[
              'knowledgetypeName',
              {rules: [{ required: true, message: '请输入类型名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="类型描述"
            >
              <a-input
                placeholder="请输入描述"
                v-decorator="[
              'descr',
              {rules: [{ required: false, message: '请输入描述'}]}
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
import { saveKnowledgetype } from '@/api/basic/knowledgetype'

export default {
  name: 'KnowledgetypeAdd',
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
      loading: false
    }
  },
  // beforeCreate () {
  //   this.form = this.$form.createForm(this)
  // },
  mounted () {
  },
  methods: {
    handleGoBack () {
      this.$router.push({ path: '/basic/knowledgetype/list' })
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          saveKnowledgetype(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `类型保存成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('saveKnowledgetype catch ', err)
          })
        }
      })
    }
  }
}
</script>
