<template>
  <div>
    <a-modal
      title="费用项目编辑"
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
              label="费用项目"
            >
              <a-input
                placeholder="请输入费用项目"
                v-decorator="[
              'itemName',
              {rules: [{ required: true, message: '请输入费用项目'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <upload-in-form
              prop="avatar"
              label="LOGO图片"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
              required
            />
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getFeeById, updateFee } from '@/api/basic/fee'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'FeeEdit',
  components: {
    UploadInForm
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
      itemId: '',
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
            itemId: this.itemId
          }

          if (typeof values.avatar === 'object') {
              values.avatar = attachsToString(values.avatar)
          }
          const dictJson = Object.assign(did, values);

          updateFee(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `费用项目修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateFee catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (itemId) {
      const { form } = this
      getFeeById(itemId).then(res => {
        if (typeof res.data.avatar == 'string') {
           res.data.avatar = attachsToJson(res.data.avatar)
        }
        const formData = pick(res.data, ['itemName','avatar'])
        form.setFieldsValue(formData)
        this.itemId = res.data.itemId
      }).catch(err => {
        console.log('getFeeById catch ', err)
      })
    }
  }
}
</script>
