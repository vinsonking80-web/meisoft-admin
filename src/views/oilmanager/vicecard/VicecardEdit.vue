<template>
  <div>
    <a-card class="card" title="副卡信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="副卡号码"
            >
              <a-input
                placeholder="请输入副卡号"
                v-decorator="[
              'vicecardNo',
              {rules: [{ required: true, message: '请输入副卡号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="所属主卡"
            >
              <a-select v-decorator="['maintcardId', {rules: [{ required: true, message: '请选择主卡' }]}]" placeholder="请选择主卡">
                <a-select-option v-for="card in maintcard" :key="card.maintcardId">{{card.maintcardNo}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="使用单位"
            >
              <a-input-search
                placeholder="请选择使用单位"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                'corpName',
                {rules: [{ required: false, message: '请选择使用单位'}]}]"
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
import { mixin, mixinDevice } from '@/utils/mixin'
import FooterToolBar from '@/components/FooterToolbar'
import { listMaintcardAll } from '@/api/oilmanager/maintcard'
import CorpSelectList from "../../components/corp/CorpSelectList"
import { getVicecardById, updateVicecard } from '@/api/oilmanager/vicecard'

export default {
  name: 'vicecardEdit',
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
      vicecardId: '',
      maintcard: []
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadBasicData()
      this.loadEditInfo()
    })
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    loadBasicData () {
      listMaintcardAll().then(res => {
        this.maintcard = res.data
      }).catch(err => {
        console.log('listMaintcardAll catch ', err)
      })
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.corpId = this.corpId
          values.vicecardId = this.vicecardId
          updateVicecard(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `副卡修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateVicecard catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getVicecardById(this.$route.query.vicecardId).then(res => {
        const formData = pick(res.data, ['corpName', 'maintcardId', 'vicecardNo', 'descr'])
        form.setFieldsValue(formData)
        this.corpId = res.data.corpId
        this.vicecardId = res.data.vicecardId
      }).catch(err => {
        console.log('getVicecardById catch ', err)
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
