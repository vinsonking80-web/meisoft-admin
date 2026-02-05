<template>
  <div>
    <a-modal
      title="扣款项目编辑"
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
              label="扣款项目"
            >
              <a-input
                placeholder="请输入扣款项目"
                v-decorator="[
              'recoupName',
              {rules: [{ required: true, message: '请输入扣款项目'}]}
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
import { getRecoupById, updateRecoup } from '@/api/basic/recoup'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'RecoupEdit',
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
      recoupId: '',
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
            recoupId: this.recoupId
          }

          if (typeof values.avatar === 'object') {
              values.avatar = attachsToString(values.avatar)
          }
          const dictJson = Object.assign(did, values);

          updateRecoup(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `扣款项目修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateRecoup catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (recoupId) {
      const { form } = this
      getRecoupById(recoupId).then(res => {
        if (typeof res.data.avatar == 'string') {
           res.data.avatar = attachsToJson(res.data.avatar)
        }
        const formData = pick(res.data, ['recoupName','avatar'])
        form.setFieldsValue(formData)
        this.recoupId = res.data.recoupId
      }).catch(err => {
        console.log('getRecoupById catch ', err)
      })
    }
  }
}
</script>
