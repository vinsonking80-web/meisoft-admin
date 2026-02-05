<template>
  <div class="account-settings-info-view">
    <a-form layout="vertical" :form="form">
      <a-row :gutter="16">
        <a-col :md="24" :lg="16">
            <a-form-item
              label="账号"
            >
              {{ loginName }}
            </a-form-item>
            <a-form-item
              label="旧密码"
            >
              <a-input-password placeholder="请输入旧密码" v-decorator="['password',{rules: [{required: true, message: '请输入旧密码'}, { validator: validatorPassword }]}]" readOnly onfocus="this.readOnly = false"/>
            </a-form-item>

            <a-form-item
              label="新密码"
            >
              <a-input-password placeholder="请输入新密码" v-decorator="['newPassword',{rules: [{required: true, message: '请输入新密码'}, {validator: validateToNextPassword}]}]" readOnly onfocus="this.readOnly = false"/>
            </a-form-item>

            <a-form-item
              label="确认密码"
            >
              <a-input-password placeholder="请输入确认密码" v-decorator="['confirmPassword',{rules: [{required: true, message: '请输入确认密码'}, {validator: compareToFirstPassword}]}]" readOnly onfocus="this.readOnly = false"/>
            </a-form-item>

            <a-form-item>
              <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
            </a-form-item>
        </a-col>
        <a-col :md="24" :lg="8" :style="{ minHeight: '180px' }">
          <upload-in-form
            prop="avatar"
            label="头像"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
            @changeDone="changeDone"
          />
        </a-col>
      </a-row>
    </a-form>
  </div>
</template>

<script>
import store from '@/store'
import { updatePassword } from '@/api/login'
import { updateUser } from '@/api/iam/user'
import md5 from 'md5'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson} from '@/utils/util'
import { validatorPassword } from '@/utils/validator'

export default {
  components: {
    UploadInForm
  },
  data () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      loginName: store.getters.userInfo.loginName
    }
  },
  mounted () {
    const { form } = this
    form.setFieldsValue({avatar: attachsToJson(store.getters.userInfo.user.avatar)})
  },
  methods: {
    validatorPassword: validatorPassword,
    compareToFirstPassword  (rule, value, callback) {
      const form = this.form;
      if (value && value !== form.getFieldValue('newPassword')) {
        callback('两次输入的密码不匹配，请重新输入');
      }
      const regex = /(?![A-Z]*$)(?![a-z]*$)(?![0-9]*$)(?![^a-zA-Z0-9]*$)/
      if (value && !regex.test(value)) {
        callback(new Error('密码必须由大写字母、小写字母、数字、特殊符号组成'))
      }
      callback();
    },
    validateToNextPassword  (rule, value, callback) {
      const form = this.form;
      if (value && this.confirmDirty) {
        form.validateFields(['confirmPassword'], { force: true });
      }
      const regex = /(?![A-Z]*$)(?![a-z]*$)(?![0-9]*$)(?![^a-zA-Z0-9]*$)/
      if (value && !regex.test(value)) {
        callback(new Error('密码必须由大写字母、小写字母、数字、特殊符号组成'))
      }
      callback();
    },
    changeDone (fileList) {
      const avatars = []
      fileList.map(item => {
        avatars.push({name: item.name, path: item.path})
      })
      updateUser({
        userId: store.getters.userInfo.accountId,
        avatar: attachsToString(avatars)
      })
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.password = md5(values.password)
          values.newPassword = md5(values.newPassword)
          updatePassword(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `密码修改成功`
            })
            this.loading = false
          }).catch(err => {
            this.loading = false
            console.log('updatePassword catch ', err)
          })
        }
      })
    }
  }
}
</script>

<style lang="less" scoped>

  .avatar-upload-wrapper {
    height: 200px;
    width: 100%;
  }

  .ant-upload-preview {
    position: relative;
    margin: 0 auto;
    width: 100%;
    max-width: 180px;
    border-radius: 50%;
    box-shadow: 0 0 4px #ccc;

    .upload-icon {
      position: absolute;
      top: 0;
      right: 10px;
      font-size: 1.4rem;
      padding: 0.5rem;
      background: rgba(222, 221, 221, 0.7);
      border-radius: 50%;
      border: 1px solid rgba(0, 0, 0, 0.2);
    }
    .mask {
      opacity: 0;
      position: absolute;
      background: rgba(0,0,0,0.4);
      cursor: pointer;
      transition: opacity 0.4s;

      &:hover {
        opacity: 1;
      }

      i {
        font-size: 2rem;
        position: absolute;
        top: 50%;
        left: 50%;
        margin-left: -1rem;
        margin-top: -1rem;
        color: #d6d6d6;
      }
    }

    img, .mask {
      width: 100%;
      max-width: 180px;
      height: 100%;
      border-radius: 50%;
      overflow: hidden;
    }
  }
</style>
