<template>
  <div>
  <a-modal
    title="通知新建"
    style="top: 100px;"
    :width="600"
    :destroyOnClose="true"
    :confirm-loading="loading"
    v-model="localVisible"
    @ok="handleOk">
    <a-form :form="form" class="form">

      <a-row class="form-row" :gutter="8">
        <a-col :md="8" :sm="24">
          <a-form-item label="通知标题">
            <a-input
              style="width: 100%"
              placeholder="请输入"
              v-decorator="['title', {rules: [{ required: true, message: '请输入通知标题' }]}]"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row class="form-row" :gutter="8">
        <a-col :md="24" :sm="24">
          <a-form-item label="通知内容">
            <quill-editor v-decorator="['content']" />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
  </div>
</template>

<script>
import QuillEditor from '@/components/Editor/QuillEditor'
import { saveNotice } from '@/api/office/notice'
import { attachsToString } from '@/utils/util'
import { addressToSign } from '@/utils/richTextUtils'

export default {
  name: 'NoticeAdd',
  components: {
    QuillEditor
  },
  data () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk() {
      const {
        form: { validateFields }
      } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          values.content = addressToSign(values.content);
          saveNotice(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveNotice catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>