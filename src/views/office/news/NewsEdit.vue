<template>
  <div>
    <a-modal
      title="新闻编辑"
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
import { updateNews, getNewsById } from '@/api/office/news'
import { attachsToString, attachsToJson } from '@/utils/util'
import { addressToSign, signToAddress } from '@/utils/richTextUtils'
import { pick } from '@/utils/util'

export default {
  name: 'NewsEdit',
  components: {
    QuillEditor
  },
  data () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      newsId: ''
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
    },
    handleOk() {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          values.newsId = this.newsId;
          values.content = addressToSign(values.content);
          updateNews(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateNews catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(newsId) {
      const {form} = this
      getNewsById(newsId).then(res => {
        const formData = pick(res.data, ['title','content'])
        form.setFieldsValue(formData)
        this.newsId = res.data.newsId
      }).catch(err => {
        console.log('getNewsById catch ', err)
      })
    }
  }
}
</script>