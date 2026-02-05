<template>
  <div>
    <a-card class="card" title="公告内容信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="请描述公告内容"
            >
              <a-input
                placeholder="请输入公告内容"
                v-decorator="[
              'descr',
              {rules: [{ required: true, message: '请输入公告内容'}]}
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
import { getLegalnoticesById, updateLegalnotices } from '@/api/basic/legalnotices'

export default {
  name: 'LegalnoticesEdit',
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
      noticesId: '',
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
      this.$router.push({ path: '/basic/legalnoticeslist' })
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const did = {
            noticesId: this.noticesId
          }
          const dictJson = Object.assign(did, values);
          updateLegalnotices(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `拖挂轮轴修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateLegalnotices catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getLegalnoticesById(this.$route.query.noticesId).then(res => {
        const formData = pick(res.data, ['descr'])
        form.setFieldsValue(formData)
        this.noticesId = res.data.noticesId
      }).catch(err => {
        console.log('getLegalnoticesById catch ', err)
      })
    }
  }
}
</script>
