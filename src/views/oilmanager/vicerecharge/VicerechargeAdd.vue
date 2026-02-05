<template>
  <div>
    <a-card class="card" title="副卡充值信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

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
                @search="handleCorpSearch"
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
              label="充值副卡"
            >
              <a-input-search
                placeholder="请选择副卡"
                readOnly
                @search="handleViceSearch"
                v-decorator="[
                'vicecardNo',
                {rules: [{ required: true, message: '请选择副卡'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="充值金额"
          >
            <a-input
              placeholder="请输入充值金额"
              v-decorator="[
              'rechargeAmt',
              {rules: [{ required: true, message: '请输入充值金额'}]}
            ]" />
          </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述"
            >
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <corp-select-list ref="corpSelect" @change="handleCorpChange"/>
    <vice-card-select-list ref="viceSelect" @change="handleViceChange"/>
  </div>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { saveVicerecharge } from '@/api/oilmanager/vicerecharge'
import CorpSelectList from "../../components/corp/CorpSelectList"
import ViceCardSelectList from "../../components/vicecard/ViceCardSelectList";

export default {
  name: 'VicerechargeAdd',
  mixins: [mixin, mixinDevice],
  components: {
    CorpSelectList,
    ViceCardSelectList,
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
      vicecardId: ''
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
          values.vicecardId = this.vicecardId
          saveVicerecharge(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `充值保存成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('saveVicerecharge catch ', err)
          })
        }
      })
    },
    handleCorpSearch() {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.corpId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({corpName: selectedRows[0].corpName})
    },
    handleViceSearch() {
      this.$refs.viceSelect.open()
    },
    handleViceChange(selectedRows) {
      this.vicecardId = selectedRows[0].vicecardId
      const { form } = this
      form.setFieldsValue({vicecardNo: selectedRows[0].vicecardNo})
    }
  }
}
</script>
