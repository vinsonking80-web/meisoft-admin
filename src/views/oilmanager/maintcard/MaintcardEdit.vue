<template>
  <div>
    <a-card class="card" title="主卡信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="发卡公司"
            >
              <a-input-search
                placeholder="请选择发卡公司"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                'corpName',
                {rules: [{ required: true, message: '请选择发卡公司'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="主卡号码"
            >
              <a-input
                placeholder="请输入主卡号码"
                v-decorator="[
              'maintcardNo',
              {rules: [{ required: true, message: '请输入主卡号码'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="油品"
            >
              <a-select v-decorator="['oiltypeId', {rules: [{ required: true, message: '请选择油品' }]}]" placeholder="请选择油品">
                <a-select-option v-for="oil in oiltype" :key="oil.oiltypeId">{{oil.oiltypeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="办卡日期"
            >
              <a-date-picker
                style="width: 100%"
                placeholder="请选择办卡日期"
                v-decorator="['oprDate', {rules: [{ required: true, message: '请选择办卡日期' }]}]"
              />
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
  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import CorpSelectList from "../../components/corp/CorpSelectList"
import { listOiltypeAll } from '@/api/basic/oiltype'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getMaintcardById, updateMaintcard } from '@/api/oilmanager/maintcard'

export default {
  name: 'MaintcardEdit',
  mixins: [mixin, mixinDevice],
  components: {
    CorpSelectList,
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
      corpId: '',
      maintcardId: '',
      oiltype: []
    }
  },
  mounted () {
    this.loadBasicData()
    this.loadEditInfo()
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    loadBasicData () {
      listOiltypeAll().then(res => {
        this.oiltype = res.data
      }).catch(err => {
        console.log('listOiltypeAll catch ', err)
      })
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.corpId = this.corpId
          values.maintcardId = this.maintcardId
          updateMaintcard(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `主卡修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateMaintcard catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getMaintcardById(this.$route.query.maintcardId).then(res => {
        const formData = pick(res.data, ['corpName', 'maintcardNo','oiltypeId', 'oprDate', 'descr'])
        formData.oprDate = new moment(res.data.oprDate)
        form.setFieldsValue(formData)
        this.corpId = res.data.corpId
        this.maintcardId = res.data.maintcardId
      }).catch(err => {
        console.log('getMaintcardById catch ', err)
      })
    },
    handleCorpSearch() {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.corpId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({corpName: selectedRows[0].name})
    }
  }
}
</script>
