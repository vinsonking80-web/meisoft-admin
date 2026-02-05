<template>
  <div>
    <a-card class="card" title="员工绑定银行卡信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="员工姓名"
            >
              <a-input-search
                placeholder="请选择员工"
                readOnly
                @search="handleStaffSearch"
                v-decorator="[
                'staffName',
                {rules: [{ required: true, message: '请选择员工'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="企业名称"
            >
              <a-input-search
                placeholder="请选择企业"
                readOnly
                v-decorator="[
                'corpName',
                {rules: [{ required: true, message: '请选择企业'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="银行卡号"
              >
                <a-input
                  placeholder="请输入银行卡号"
                  v-decorator="[
              'bankCard',
              {rules: [{ required: true, message: '请输入银行卡号'}]}
            ]" />
              </a-form-item>
            </a-col>
        </a-row>

      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <staff-select-list ref="staffSelect" @change="handleStaffChange"/>
  </div>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { saveStaffCard } from '@/api/basic/staffcard'
import StaffSelectList from "../../components/staff/StaffSelectList"

export default {
  name: 'StaffCardAdd',
  mixins: [mixin, mixinDevice],
  components: {
    StaffSelectList,
    FooterToolBar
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
      corpId: ''
    }
  },

  mounted () {

  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.corpId = this.corpId
          values.staffId = this.staffId
          saveStaffCard(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `绑定银行卡保存成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('saveStaffCard catch ', err)
          })
        }
      })
    },
    handleStaffSearch() {
      this.$refs.staffSelect.open()
    },
    handleStaffChange(selectedRows) {
      this.staffId = selectedRows[0].staffId
      this.corpId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({staffName: selectedRows[0].staffName})
      form.setFieldsValue({corpName: selectedRows[0].corpName})
    }
  }
}
</script>
