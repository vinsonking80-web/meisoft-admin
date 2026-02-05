<template>
  <div>
    <a-modal
      title="货物包装编辑"
      style="top: 100px;"
      :width="800"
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
              label="货物包装"
            >
              <a-input
                placeholder="请输入货物包装"
                v-decorator="[
              'packageName',
              {rules: [{ required: true, message: '请输入货物包装'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getPackageById, updatePackage } from '@/api/basic/package'

export default {
  name: 'PackageEdit',
  data () {
    return {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 5 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 12 }
      },
      buttonCol: {
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 12, offset: 5 }
        }
      },
      form: this.$form.createForm(this),
      packageId: '',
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
          const did = {
            packageId: this.packageId
          }
          const dictJson = Object.assign(did, values);
          updatePackage(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `货物包装修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updatePackage catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (packageId) {
      const { form } = this
      getPackageById(packageId).then(res => {
        const formData = pick(res.data, ['packageName'])
        form.setFieldsValue(formData)
        this.packageId = res.data.packageId
      }).catch(err => {
        console.log('getPackageById catch ', err)
      })
    }
  }
}
</script>
