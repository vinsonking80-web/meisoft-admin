<template>
  <div>
    <a-modal
      title="新闻新建"
      style="top: 100px;"
      :width="600"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

      <a-row :gutter="48">
        <a-col :md="8" :sm="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="新闻标题">
            <a-input
              style="width: 100%"
              placeholder="请输入"
              v-decorator="['title', {rules: [{ required: true, message: '请输入新闻标题' }]}]"
            />
          </a-form-item>
        </a-col>
        </a-row>
        <a-row :gutter="48">
        <a-col :md="24" :sm="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="新闻内容">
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
import { saveNews } from '@/api/office/news'
import { attachsToString } from '@/utils/util'
import { addressToSign } from '@/utils/richTextUtils'

export default {
  name: 'NewsAdd',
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
          saveNews(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveNews catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>