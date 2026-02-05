<template>
  <div>
    <a-modal
      title="费用项目新建"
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
              label="费用项目"
            >
              <a-input
                placeholder="请输入费用项目"
                v-decorator="[
              'itemName',
              {rules: [{ required: true, message: '请输入费用项目'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :md="24" :lg="8" :style="{ minHeight: '180px' }">
            <upload-in-form
              prop="avatar"
              label="LOGO头像"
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
import { saveFee } from '@/api/basic/fee'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString } from '@/utils/util'

export default {
  name: 'FeeAdd',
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
      localVisible: false
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          if (typeof values.avatar === 'object') {
              values.avatar = attachsToString(values.avatar)
          }
          saveFee(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `费用项目保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveFee catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
