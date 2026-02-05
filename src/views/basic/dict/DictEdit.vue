<template>
  <div>
    <a-modal
      title="字典编辑"
      style="top: 100px;"
      :width="500"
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
              label="字典分类">
              <a-input placeholder="请输入字典分类" v-decorator="['category',{rules: [{ required: true, message: '请输入字典分类'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="字典名称">
              <a-input placeholder="请输入字典名称" v-decorator="['name',{rules: [{ required: true, message: '请输入字典名称'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="字典值">
              <a-input placeholder="请输入字典值" v-decorator="['value',{rules: [{ required: true, message: '请输入字典值'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述">
              <a-textarea rows="2" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getDictionaryById, updateDictionary } from '@/api/basic/dictionary'

export default {
  name: 'DictEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      dictId: '',
      loading: false,
      localVisible: false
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
          values.dictId = this.dictId
          updateDictionary(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `字典修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateDictionary catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (dictId) {
      const { form } = this
      getDictionaryById(dictId).then(res => {
        const formData = pick(res.data, ['category', 'name', 'value', 'descr'])
        form.setFieldsValue(formData)
        this.dictId = res.data.dictId
      }).catch(err => {
        console.log('getDictionaryById catch ', err)
      })
    }
  }
}
</script>
