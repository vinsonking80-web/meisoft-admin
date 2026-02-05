<template>
  <div>
    <a-modal
      title="家庭成员编辑"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
              <driver-select-form
                label="司机姓名"
                :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
                :syncValue="syncValue"
                requiredMessages="请输入司机姓名"
                required
              />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="家庭成员姓名"
            >
              <a-input
                placeholder="请输入姓名"
                v-decorator="[
              'familyName',
              {rules: [{ required: true, message: '请输入姓名'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="家庭成员手机"
            >
              <a-input
                placeholder="请输入手机"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入手机'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="家庭成员关系"
            >
              <a-input
                placeholder="请输入关系"
                v-decorator="[
              'rexman',
              {rules: [{ required: true, message: '请输入关系'}]}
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
import { getDriverFamilyById, updateDriverFamily } from '@/api/basic/driverfamily'
import DriverSelectForm from "@/views/components/driver/DriverSelectForm"

export default {
  name: 'DriverfamilyEdit',
  components: {
    DriverSelectForm
  },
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
      loading: false,
      localVisible: false,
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
          values.familyId = this.familyId
          updateDriverFamily(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `家庭成员修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateDriverFamily catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (dictId) {
      const { form } = this
      getDriverFamilyById(dictId).then(res => {
        const formData = pick(res.data, ['driverId', 'familyName', 'mobile', 'rexman'])
        form.setFieldsValue(formData)
        this.driverId = res.data.driverId
        this.familyId = res.data.familyId

        this.syncValue = [{text: res.data.driverName, value: res.data.driverId }]
      }).catch(err => {
        console.log('getDriverFamilyById catch ', err)
      })
    }
  }
}
</script>
