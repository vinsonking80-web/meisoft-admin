<template>
  <div>
    <a-form-item v-bind="formItemProps">
      <slot slot="label" name="label">{{label}}</slot>
      <a-select
        v-decorator="[
          prop,
          {
            rules: [{ required, message: requiredMessages }],
            initialValue
          }
        ]"
        allowClear
        show-search
        :mode="mode"
        style="width: 100%"
        :filter-option="false"
        :not-found-content="loading ? undefined : null"
        @search="handleSearch"
        @change="handleChange">
        <a-spin v-if="loading" slot="notFoundContent" size="small"/>
        <a-select-option v-for="d in localData" :key="d.value">
          {{ d.text }}
        </a-select-option>
      </a-select>
    </a-form-item>
  </div>
</template>

<script>
  import { listSelector } from '@/api/basic/clientshippingaddress'

  export default {
    name: 'FromaddressSelectForm',
    props: {
      // 初始值
      initialValue: {
        type: [Array, String],
        default: () => ''
      },
      required: {
        type: Boolean,
        default: false
      },
      requiredMessages: {
        type: String,
        default: '必填项'
      },
      mode: {
        type: String,
        default: 'default'
      },
      formItemProps: {
        type: Object,
        default: () => {}
      },
      prop: {
        type: String,
        default: 'addressId'
      },
      label: {
        type: String,
        default: ''
      },
      syncValue: {
        type: [Array],
        default: () => []
      }
    },
    data () {
      return {
        localData: [],
        loading: false,
      }
    },
    watch: {
      syncValue(newVal, oldVal) {
        this.localData = newVal
      }
    },
    methods: {
      handleSearch(value) {
        this.loading = true;
        listSelector({ condition: value }).then(res => {
          this.localData = res.data
        }).catch(err => {
          console.log('listSelector catch ', err)
        }).finally(() => {
          this.loading = false
        })
      },
      handleChange(value) {
      }
    }
  }
</script>
