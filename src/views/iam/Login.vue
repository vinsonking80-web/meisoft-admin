<template>
  <div class="main">
    <div style="text-align:center;padding:5px 0 5px">
      <img src="~@/assets/login/logo.png" height="54" alt="logo">
    </div>
    <div class="label">全国热线 4000-5656-80</div>
    <a-form style="width: 70%;min-width: 160px;margin: 0 auto"
            id="formLogin"
            class="user-layout-login"
            ref="formLogin"
            :form="form"
            @submit="handleSubmit">
      <a-form-item>
        <a-input  class="inputer"
                  size="large"
                  type="text"
                  placeholder="请输入用户"
                  v-decorator="['loginName',{rules: [{ required: true, message: '请输入用户' }], validateTrigger: 'blur'}]">
        </a-input>
      </a-form-item>
      <a-form-item>
        <a-input  class="inputer"
                  size="large"
                  type="password"
                  autocomplete="false"
                  placeholder="请输入密码"
                  v-decorator="['password',{rules: [{ required: true, message: '请输入密码' }, { validator: validatorPassword }], validateTrigger: 'blur'}]">
        </a-input>
      </a-form-item>
      <a-form-item style="padding-top:20px">
        <a-checkbox v-decorator="['agreement', { valuePropName: 'checked', rules: [{ required: true, message: '请阅读并同意用户协议及隐私协议' }], validateTrigger: 'change'}]">
          我已阅读并同意
          <a href="" class="underline" target="_blank"> 用户协议、隐私协议</a>
        </a-checkbox>
      </a-form-item>
      <a-form-item style="margin-top:40px">
        <a-button size="large"  shape="round"  type="primary" htmlType="submit" class="login-button" :loading="state.loginBtn" :disabled="state.loginBtn">立即登录</a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script>
import md5 from 'md5'
import { mapActions } from 'vuex'
import { timeFix } from '@/utils/util'
import { validatorPassword } from '@/utils/validator'

export default {
  data () {
    return {
      loginBtn: false,
      form: this.$form.createForm(this),
      state: {
        time: 60,
        loginBtn: false
      }
    }
  },
  methods: {
    validatorPassword: validatorPassword,
    ...mapActions(['Login', 'Logout']),
    handleSubmit (e) {
      e.preventDefault()
      const { form: { validateFields }, state, Login } = this
      state.loginBtn = true
      const validateFieldsKey = ['loginName', 'password', 'agreement']
      validateFields(validateFieldsKey, { force: true }, (err, values) => {
        if (!err) {
          values.password = md5(values.password)
          Login(values)
            .then(res => this.loginSuccess(res))
            .catch(err => this.requestFailed(err))
            .finally(() => {
              state.loginBtn = false
            })
        } else {
          setTimeout(() => {
            state.loginBtn = false
          }, 600)
        }
      })
    },
    loginSuccess (res) {
      this.$router.push({ name: 'index' })
      // 延迟 1 秒显示欢迎信息
      setTimeout(() => {
        this.$notification.success({
          message: '欢迎',
          description: `${timeFix()}，欢迎回来`
        })
      }, 2000)
    },
    requestFailed (err) {
      console.log('login error', err)
    }
  }
}
</script>

<style lang="less" scoped>
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus,
  input:-webkit-autofill:active {
    box-shadow: 0 0 0px 1000px white inset;
    -webkit-box-shadow: 0 0 0px 1000px white inset;
  }
  .user-layout-login {
    label {
      font-size: 16px;
    }
    .captcha {
      width: 100px;
      height: 50px;
      float: right;
      cursor: pointer;
      border: 1px solid #d9d9d9;
      border-radius: 4px;
    }
    .forge-password {
      font-size: 14px;
    }
    button.login-button {
      padding: 0 15px;
      font-size: 15px;
      height: 40px;
      width: 100%;
      background-color: #005EAD;
      color: #ffffff !important;
    }
  }
  .label {
    margin: 20px;
    font-size: 26px;
    font-family: Source Han Sans CN;
    font-weight: bold;
    color: #333333;
    line-height: 74px;
    text-align: center;
  }
  .inputer {
    height: 50px;
    border: 0;
    border-bottom: 1px solid #F5F5F5;
    border-radius: 0;
    padding-left: 0;
    font-size: 20px;
    color: #333;
    &:focus {
      box-shadow: none;
      border-color: #cccccc;
      background: #ffffff;
    }
  }
  .underline {
    color: #005EAD;
    font-size:16px;
    text-decoration: underline;
  }
  .main {
    margin-left: 800px;
  }
  /deep/ .ant-checkbox-inner {
    border-radius: 50%;
  }
  /deep/ .ant-checkbox-checked .ant-checkbox-inner {
    border-color: #005EAD;
    background-color: #005EAD;
    border-radius: 50%;
  }
</style>
