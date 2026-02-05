<template>
  <div>
    <a-modal
      title="家庭成员新建"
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
import { saveDriverFamily } from '@/api/basic/driverfamily'
import DriverSelectForm from "@/views/components/driver/DriverSelectForm"

export default {
  name: 'DriverFamilyAdd',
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
      localVisible: false
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          saveDriverFamily(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `家庭成员保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveDriverFamily catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
