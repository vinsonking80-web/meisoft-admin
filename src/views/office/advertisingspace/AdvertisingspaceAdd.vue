<template>
  <div>
    <a-modal
      title="广告发布新建"
      style="top: 100px;"
      :width="600"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="广告分类"
            >
              <a-select v-decorator="['typeId', {rules: [{ required: true, message: '请选择广告分类' }]}]" placeholder="请选择广告分类">
                <a-select-option v-for="AdvType in AdvTypes" :key="AdvType.typeId">{{AdvType.typeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="跳转分类"
            >
              <a-select v-decorator="['jumpId', {rules: [{ required: true, message: '请选择跳转分类' }]}]" placeholder="请选择跳转分类">
                <a-select-option v-for="JumpType in JumpTypes" :key="JumpType.jumpId">{{JumpType.jumpName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="跳转链接"
            >
              <a-input
                placeholder="请输入跳转链接"
                v-decorator="[
              'jumpLink',
              {rules: [{ required: true, message: '请输入跳转链接'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-card class="card" title="广告图片" :bordered="false">
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <upload-in-form
                prop="attachs"
                listType="picture-card"
                pictureSize="small"
                :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
                :maxFileNum="1"
                required
              />
            </a-col>
          </a-row>
        </a-card>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveAdvertisingspace } from '@/api/office/advertisingspace'
import { listAdvertisementtypeAll } from '@/api/basic/advertisementtype'
import { listJumptypeAll } from '@/api/basic/jumptype'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString } from '@/utils/util'

export default {
  name: 'AdvertisingspaceAdd',
  components: {
    UploadInForm
  },
  data () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      AdvTypes: [],
      JumpTypes: []
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
      this.loadBasicData ()
    },
    handleOk() {
      const {
        form: { validateFields }
      } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;

          if (typeof values.attachs === 'object') {
            values.attachs = attachsToString(values.attachs)
          }

          saveAdvertisingspace(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `广告发布保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveAdvertisingspace catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadBasicData () {
      listAdvertisementtypeAll().then(res => {
        this.AdvTypes = res.data
      }).catch(err => {
        console.log('listAdvertisementtypeAll catch ', err)
      })
      listJumptypeAll().then(res => {
        this.JumpTypes = res.data
      }).catch(err => {
        console.log('listJumptypeAll catch ', err)
      })
    }
  }
}
</script>