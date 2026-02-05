<template>
  <span class="pro-input">
    <a-input
      :value="value"
      @change="handleChange"
      @click="()=> $emit('click')"
      v-bind="$attrs"
    >
      <a-icon v-if="value" @click="clearInput" slot="suffix" type="close-circle" theme="filled"></a-icon>
    </a-input>
  </span>
</template>

<script>
  export default {
    name: 'SInput',
    model: {
      prop: 'value',
      event: 'change'
    },
    props: {
      value: {},
      form: {},
      clearFields: {},
      clearMode: {
        type: String,
        default: 'empty',
        validator(value) {
          return ['undefined', 'empty'].indexOf(value)
        }
      }
    },
    methods: {
      hasProp(instance, prop) {
        let $options = instance.$options || {},
          propsData = $options.propsData || {};
        return prop in propsData;
      },
      handleChange(e) {
        if (this.hasProp(this,'value')) {
          this.$emit('change', e.target.value);
        }else {
          this.$emit('change', e);
        }
        this.$emit('input', e);
      },
      clearInput() {
        let clearVal = this.clearMode === 'empty' ? '' : undefined;

        this.$emit('change.value', clearVal);
        this.$emit('change', clearVal);
        this.$emit('input', clearVal);

        if (this.form && Array.isArray(this.clearFields)) {
          if (this.clearMode === 'empty') {
            let fieldsValue = {};
            this.clearFields.map(filed => {
              fieldsValue[filed] = '';
            });
            this.form.setFieldsValue(fieldsValue);
          }else if (this.clearMode === 'undefined') {
            this.form.resetFields(this.clearFields)
          }
        }
      }
    }
  }
</script>

<style lang="less" scoped>
  .pro-input {
    /deep/ .anticon {
      font-size: 12px;
      color: rgba(0, 0, 0 , 0.25);
      cursor: pointer;
      opacity: 0;
      &:hover {
        color: rgba(0, 0, 0, 0.45);
      }
      transition: color, opacity .2s;
    }
    &:hover {
      .anticon {
        opacity: 1;
      }
    }
  }
</style>