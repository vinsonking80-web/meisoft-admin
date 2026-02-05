<template>
  <a-form-item v-bind="bindProps">
    <slot name="label" slot="label"></slot>
    <classify-upload
      v-decorator="registerDecorator()"
      @change="change"
      :rule="rule"
      :category="category"
      v-binf="$attrs"
    >
      <slot></slot>
      <template #extract="arg">
        <slot name="extract" v-bind="arg"></slot>
      </template>
    </classify-upload>
  </a-form-item>
</template>

<script>

  import ClassifyUpload from './ClassifyUpload'
  import { mixinDictionary } from '@/utils/mixin'

  export default {
    name: 'ClassifyUploadInForm',
    mixins: [mixinDictionary],
    data() {
      return {
        categoryOpts: [],
        categoryOptsMap: {},
        dictionaryQueryDefine: {
          '0033': 'categoryOpts'
        }
      }
    },
    props: {
      // 字段名
      prop: {
        type: String,
        default: 'attchs'
      },
      required: {
        type: Boolean,
        default: null
      },
      label: {
        type: String,
        default: undefined
      },
      formItemProps: Object,
      requiredMessage: {
        type: String,
        default: '请上传'
      },
      rule: Object,
      initialValue: Array,
      busiFormValidator: Function,
      category: [String, Array]
    },
    computed: {
      bindProps() {
        if (this.label) {
          return {label: this.label, ...this.formItemProps}
        }else {
          return this.formItemProps;
        }
      }
    },
    components: {
      ClassifyUpload
    },
    methods: {
      change(attchs) {
        this.$emit('change', attchs);
      },
      // 是否有必选的规则
      hasRequiredRule() {
        if (this.rule) {
          return Object.keys(this.rule).some(category => {
            let categoryRule = this.rule[category] || {};
            return categoryRule.required || categoryRule.halfRequired
          })
        }else {
          return  false
        }
      },
      // 验证文件列表
      validatorFileList(rule, value, callback, fieldRequired) {
        let required = typeof fieldRequired === 'boolean' ? fieldRequired : (
          typeof this.required == 'boolean' ? this.required : this.hasRequiredRule()
        )
        if (typeof value == 'string') {
          value = JSON.parse(value)
        }
        if (this.rule) {
          let requiredMessage = [], halfCategorys = [], categoryRecoredMap = {};
          if (Array.isArray(value)) {
            value.map(({category, fileRecords}) => {
              categoryRecoredMap[category] = fileRecords;
            })
          }
          Object.keys(this.rule).map(category => {
            let categoryRule = this.rule[category];
            if (categoryRule.required) {
              let fileRecords = categoryRecoredMap[category];
              if (!fileRecords || (Array.isArray(fileRecords)) && !fileRecords.length) {
                requiredMessage.push(this.categoryOptsMap[category].name);
              }
            }else if (categoryRule.halfRequired) {
              halfCategorys.push(category);
            }
          })

          if (halfCategorys.length) {
            let halfNames = [];
            if (!halfCategorys.some(category => {
              let fileRecords = categoryRecoredMap[category];
              halfNames.push(this.categoryOptsMap[category].name);
              return Array.isArray(fileRecords) && fileRecords.length;
            })) {
              requiredMessage.push(halfNames.join('/'));
            }
          }

          if (requiredMessage.length) {
            callback(`必须上传${requiredMessage.join('，')}类型附件`)
          }else if (required) {
            // 没有定义rule，按required进行判断
            if (!value || (Array.isArray(value) && !value.length)) {
              callback(this.requiredMessage);
            }else {
              callback()
            }
          }else {
            callback()
          }
        }else if (required) {
          // 没有自定义rule，按required进行判断
          if (!value || (Array.isArray(value) && !value.length)) {
            callback(this.requiredMessage);
          }else {
            callback()
          }
        }else {
          callback()
        }
      },
      registerDecorator() {
        let required = typeof this.required === 'boolean' ? this.required : this.hasRequiredRule();
        if (typeof this.busiFormValidator == 'function') {
          return this.busiFormValidator({
            field: this.prop, required, initialValue: this.initialValue,
            valuePropName: 'fileList', validator: this.validatorFileList
          })
        }else {
          return [this.prop, {
            rules: [{required, message: this.requiredMessage, validator: this.validatorFileList}],
            valuePropName: 'fileList', initialValue: this.initialValue
          }]
        }
      }
    }
  }
</script>

<style scoped>

</style>