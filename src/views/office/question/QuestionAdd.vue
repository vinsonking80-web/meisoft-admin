<template>
<div>
  <a-modal
    title="问题新增"
    style="top: 50px;"
    :width="700"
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
        <a-col :md="8" :sm="24">
          <a-form-item label="问题描述">
            <a-textarea rows="5" v-decorator="['descr', {rules: [{ required: false, message: '请输入问题描述' }]}]" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row class="form-row" :gutter="8">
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
import { attachsToString } from '@/utils/util'
import { mapGetters } from 'vuex'
import UploadInForm from '@/views/components/upload/UploadInForm'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"
import { saveQuestion } from '@/api/office/question'

export default {
  name: 'QuestionAdd',
  components: {
    CorpSelectForm,
    UploadInForm
  },
  computed: {},
  data() {
    return {
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
    }
  },
  methods: {
    handleCorpSearch(value) {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.corpId = selectedRows[0].corpId
      const {form} = this
      form.setFieldsValue({corpName: selectedRows[0].name})
    },
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk() {
      const {form: {validateFields}} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          saveQuestion(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `问题保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveQuestion catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
