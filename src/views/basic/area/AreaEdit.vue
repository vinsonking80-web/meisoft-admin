<template>
  <a-form :form="form" @submit="handleSubmit">
    <a-card title="地区信息" class="pro-card">
      <a-row :gutter="8">
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="父地区名称">
              {{parentAreaName}}
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="8">
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="地区编码">
            {{areaId}}
          </a-form-item>
        </a-col>
      </a-row>
      <a-row :gutter="8">
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="地区名称">
            <a-input style="width: 100%" placeholder="请输入" v-decorator="['areaName', {rules: [{ required: true, message: '请输入地区名称' }]}]" />
          </a-form-item>
        </a-col>
      </a-row>
    </a-card>

    <footer-tool-bar
      :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>
  </a-form>
</template>

<script>
import {pick} from '@/utils/util'
import FooterToolBar from '@/components/FooterToolbar'
import { updateArea, getAreaById } from '@/api/basic/area'
import { mixin, mixinDevice } from '@/utils/mixin'

export default {
  name: 'AreaEdit',
  mixins: [mixin, mixinDevice],
  components: {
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
      form: this.$form.createForm(this),
      treeData: [],
      loading: false,
      areaId: '',
      parentAreaName: ''
    }
  },
  mounted () {
    this.loadEditInfo();
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          values.areaId = this.areaId;
          this.loading = true;
          updateArea(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `地区保存成功`
            })
            this.loading = false;
            this.handleGoBack();
          }).catch(err => {
            this.loading = false
            console.log('updateArea catch ', err)
          })
        }
      });
    },
    loadEditInfo () {
      const { areaId } = this.$route.query;
      getAreaById(areaId).then(res => {
        const formData = pick(res.data, ['areaName'])
        this.form.setFieldsValue(formData)
        this.areaId = res.data.areaId
        this.parentAreaName = res.data.parentAreaName
      }).catch(err => {
        console.log('getAreaById catch ', err)
      })
    }
  }
}
</script>
