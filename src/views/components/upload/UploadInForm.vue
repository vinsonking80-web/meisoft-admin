<template>
  <a-form-item v-bind="formItemProps">
    <slot slot="label" name="label">{{label}}</slot>
    <slot name="descr"></slot>
    <upload
      v-decorator="[
        prop,
        {
          rules: [{required, validator: validatorFileList}],
          valuePropName: 'fileList', validateTrigger: false, validateFirst: true,
          initialValue
        }
      ]"
      @change="fileList => $emit('change', fileList)"
      @changeDone="fileList => $emit('changeDone', fileList)"
      v-bind="$attrs"
    >
      <slot></slot>
    </upload>
  </a-form-item>
</template>

<script>

  import Upload from './Upload'

  export default {
    name: 'UploadInForm',
    components: {
      Upload
    },
    props: {
      // 初始值
      initialValue: [Array, String],
      required: {
        type: Boolean,
        default: false
      },
      requiredMessages: {
        type: String,
        default: '请上传'
      },
      label: {
        type: String,
        default: ''
      },
      formItemProps: {
        type: Object
      },
      prop: {
        type: String,
        default: 'attach'
      }
    },
    methods: {
      // 验证文件列表
      validatorFileList(rule, value, callback) {
        // 当附件列表为空的时候
        if (this.required) {
          if (typeof value == 'string') {
            value = JSON.parse(value)
          }
          if (!value || (Array.isArray(value) && !value.length)) {
            callback(this.requiredMessages)
          }else if (value.every(({status}) => status === 'done')) {
            callback()
          }else {
            callback('文件上传未完毕，请稍后')
          }
        }else {
          callback()
        }
      }
    }
  }
</script>

<style scoped>

</style>