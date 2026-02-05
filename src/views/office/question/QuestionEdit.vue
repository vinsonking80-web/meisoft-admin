<template>
  <div>
  <a-modal
    title="问题编辑"
    style="top: 50px;"
    :width="600"
    :destroyOnClose="true"
    :confirm-loading="loading"
    v-model="localVisible"
    @ok="handleOk">
    <a-form :form="form" class="form">

      <a-row class="form-row" :gutter="8">
        <a-col :md="8" :sm="24">
          <corp-select-form
            label="货主公司"
            :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
            :syncValue="syncValue"
            requiredMessages="请输入货主公司"
            required
          />
        </a-col>
      </a-row>
      <a-row class="form-row" :gutter="8">
        <a-col :md="8" :sm="24">
          <a-form-item label="模块名称">
            <a-input
              style="width: 100%"
              placeholder="请输入"
              v-decorator="['moduleName', {rules: [{ required: true, message: '请输入模块名称' }]}]"
            />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row class="form-row" :gutter="8">
        <a-col :md="8" :sm="24">
          <a-form-item label="要求完成时间">
            <a-date-picker
              style="width: 100%"
              placeholder="请输入"
              v-decorator="['claimEndDate', {rules: [{ required: true, message: '请选择要求完成时间' }]}]"
            />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row class="form-row" :gutter="8">
        <a-col :md="24" :sm="24">
          <a-form-item label="问题描述">
            <a-textarea rows="5" v-decorator="['descr', {rules: [{ required: false, message: '请输入问题描述' }]}]" />
          </a-form-item>
        </a-col>
        <a-col :md="8" :sm="24">
          <upload-in-form
            prop="attachs"
            label="问题图片"
            listType="picture-card"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="10"
            required
          />
        </a-col>
      </a-row>
    </a-form>
  </a-modal>

  </div>
</template>

<script>
import { attachsToString, attachsToJson, pick } from '@/utils/util'
import { mapGetters } from 'vuex'
import UploadInForm from '@/views/components/upload/UploadInForm'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"
import { submitQuestion, getQuestionById } from '@/api/office/question'

export default {
  name: 'QuestionEdit',
  components: {
    CorpSelectForm,
    UploadInForm
  },
  data () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      questionId: '',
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
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.questionId = this.questionId
          submitQuestion(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `问题修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('submitQuestion catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(questionId) {
      const {form} = this
      getQuestionById(questionId).then(res => {
        const formData = pick(res.data, ['corpId', 'moduleName','descr'])
        form.setFieldsValue(formData)
        this.questionId = res.data.questionId
        this.syncValue = [{text: res.data.corpName, value: res.data.corpId }]
      }).catch(err => {
        console.log('getClientById catch ', err)
      })
    }
  }
}
</script>
