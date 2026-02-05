<!--
 * @Description:
 * @Author: kcz
 * @Date: 2019-12-30 00:37:05
 * @LastEditors: kcz
 * @LastEditTime: 2020-03-22 20:56:48
 -->
<template>
  <a-modal
    title="代码"
    :footer="null"
    :visible="visible"
    @cancel="handleCancel"
    wrapClassName="code-modal-9136076486841527"
    style="top:20px;"
    width="850px"
    :destroyOnClose="true"
  >
    <previewCode :exportFileName="exportFileName" :editorJson="editorVueJson" fileFormat="vue" />
  </a-modal>
</template>
<script>

/* eslint-enable */
import previewCode from '../../PreviewCode/index'
import { analysisJsonInfo } from '../../KFormDesign/config/utils'
import prettier from 'prettier/standalone'
import parserBabel from 'prettier/parser-babel'
import parserHtml from 'prettier/parser-html'

const prettierPlugins = [parserBabel, parserHtml]

export default {
  name: 'CodeModal',
  props: {
    exportFileName: {
      type: String,
      default: 'Design'
    }
  },
  data () {
    return {
      visible: false,
      editorVueJson: '',
      jsonData: {},
      jsonDataString: '',
      basicsItems: [], // 基础控件的集合
      basicsTypes: [], // 基础控件类型的集合
      enumDynamicKeys: [], // 动态类型为枚举的键名集合
      dictDynamicKeys: [], // 动态类型为字典的键名集合
      dataDynamicKeys: [], // 动态类型为其他数据的键名集合
      funDynamicKeys: [] // 动态类型为函数的键名集合
    }
  },
  watch: {
    visible (val) {
      if (val) {
        let { basicsItems, basicsTypes, enumDynamicKeys, dictDynamicKeys, dataDynamicKeys, funDynamicKeys } = analysisJsonInfo(this.jsonData)
        // 得到基础控件的集合
        this.basicsItems = basicsItems;
        this.basicsTypes = basicsTypes;
        // 得到动态的字典值/枚举值名字
        this.enumDynamicKeys = enumDynamicKeys
        this.dictDynamicKeys = dictDynamicKeys
        this.dataDynamicKeys = dataDynamicKeys
        this.funDynamicKeys = funDynamicKeys
        this.jsonDataString = JSON.stringify(this.jsonData)
      }
    },
    jsonDataString () {
      this.editorVueJson = prettier.format(this.createVueCode(), {
        plugins: prettierPlugins,
        parser: 'html',
        semi: false, // 消除结尾分号
        trailingComma: 'es5' // 消除结尾逗号
      })
    }
  },
  components: {
    previewCode
  },
  methods: {
    handleCancel () {
      this.visible = false
    },
    // 生成依赖导入的相关代码
    createImportsCode () {
      let imports = [], utilsMixin = ['mixin', 'mixinDevice']
      let { apiName, apiPath } = this.jsonData.config

      // 1,如果存在动态的字典数据,则需要导入字典的查询mixin
      if (this.dictDynamicKeys.length) {
        utilsMixin.push('mixinDictionary')
      }
      imports.push(`import {${utilsMixin.join(', ')}} from '@/utils/mixin';`)

      // 2,导入接口相关
      if (apiName && apiPath) {
        imports.push(`import {${apiName}} from '${apiPath}';`)
      }

      // 3,根据基础类型处理导入
      if (this.basicsTypes) {
        // 需要转化时间，需要导入moment对象
        if (this.basicsTypes.includes('date')) {
          imports.push(`import moment from 'moment';`)
        }
      }

      return imports.length ? imports.join('\n') : ''
    },
    // 生成Vue data属性相关代码
    createVueDataAttrCode () {
      let attr = {
        loading: false,
        jsonData: this.jsonData
      }

      // 1,如果存在动态的字典数据,则生成字典相关声明
      if (this.dictDynamicKeys.length) {
        let dictionaryQueryDefine = {}
        for (let i = 0; i < this.dictDynamicKeys.length; i++) {
          const dictDynamicKey = this.dictDynamicKeys[i], optName = `opt_${dictDynamicKey}`
          attr[optName] = []
          dictionaryQueryDefine[dictDynamicKey] = optName
        }
        attr.dictionaryQueryDefine = dictionaryQueryDefine
      }

      return `data() {return ${JSON.stringify(attr)} },`
    },
    // 生成Vue mixins属性相关代码
    createVueMixinsAttrCode () {
      let mixins = ['mixin', 'mixinDevice']

      // 1,如果存在动态的字典数据,则使用字典的mixin
      if (this.dictDynamicKeys.length) {
        mixins.push('mixinDictionary')
      }

      return mixins.length ? `mixins: [${mixins.join(',')}],` : ''
    },
    // 生成Vue computed属性相关代码
    createVueComputedAttrCode () {
      let attr = [], dynamicData = []

      // 1,如果存在动态的字典数据,则生成动态取字典值的计算属性
      if (this.dictDynamicKeys.length) {
        let dynamicDictData = []
        for (let i = 0; i < this.dictDynamicKeys.length; i++) {
          const dictDynamicKey = this.dictDynamicKeys[i],
            row = `'${dictDynamicKey}': this[this.dictionaryQueryDefine['${dictDynamicKey}']]`
          !dynamicDictData.includes(row) && dynamicDictData.push(row)
        }
        dynamicData.push(`${dynamicDictData.join(',')}`)
      }

      // 2,如果存在动态函数
      if (this.funDynamicKeys.length) {
        let dynamicFunData = []
        for (let i = 0; i < this.funDynamicKeys.length; i++) {
          const funDynamicKey = this.funDynamicKeys[i],
            row = `'${funDynamicKey}': this.${funDynamicKey}`
          !dynamicFunData.includes(row) && dynamicFunData.push(row)
        }
        dynamicData.push(`${dynamicFunData.join(',')}`)
      }

      // 3,如果存在动态数据
      if (this.dataDynamicKeys.length) {
        let dynamicFieldData = []
        for (let i = 0; i < this.dataDynamicKeys.length; i++) {
          const dataDynamicKey = this.dataDynamicKeys[i],
            row = `'${dataDynamicKey}': null`
          !dynamicFieldData.includes(row) && dynamicFieldData.push(row)
        }
        dynamicData.push(`${dynamicFieldData.join(',')}`)
      }

      // 增加计算属性
      if (dynamicData.length) {
        attr.push(`dynamicData() {return { ${dynamicData.join(',')} }}`)
      }
      return attr.length ? `computed: { ${attr.join(',')} },` : ''
    },
    // 生成Vue methods属性相关代码
    createVueMethodsAttrCode () {
      let dynamicFunData = []
      // 1,如果存在动态函数
      if (this.funDynamicKeys.length) {
        for (let i = 0; i < this.funDynamicKeys.length; i++) {
          const funDynamicKey = this.funDynamicKeys[i],
            row = `'${funDynamicKey}'() {alert('触发了${funDynamicKey}')}`
          !dynamicFunData.includes(row) && dynamicFunData.push(row)
        }
      }
      return `
          methods: {
            ${dynamicFunData.length ? dynamicFunData.join(',') + ',' : ''}
            handleGoBack() {
               this.$router.back();
            },
            handleSubmit(p) {
               // 通过表单提交按钮触发，获取promise对象
               this.$refs.KFB.getData().then(formData => {
                  ${this.createHandleFormDateCode()}
                  ${this.createFormActionCode()}
               })
               .catch(err => {
                 // 校验失败
                 this.$notification.warn({
                   message: '请正确填写表单'
                 })
               })
            }
          }
        `
    },
    // 创建表单提交处理代码
    createFormActionCode () {
      let { apiName, apiPath } = this.jsonData.config
      if (apiName && apiPath) {
        return `
            ${apiName}(formData).then(res => {
              // 提交成功
              this.$notification.success({
                message: '提交成功'
              })
            }).finally(() => {
              this.loading = false
            })
          `
      } else {
        return ''
      }
    },
    // 创建处理表单数据的代码
    createHandleFormDateCode () {
      let code = [];

      // 基础控件特殊处理
      if (this.basicsItems) {
        for (let i = 0; i < this.basicsItems.length; i++) {
          const { type, options, model } = this.basicsItems[i]
          switch (type) {
            case 'date':
              options && options.format && code.push(`
                // 处理moment
                if (formData.${model} && moment.isMoment(formData.${model})) {
                  formData.${model} = formData.${model}.format('${options.format}')
                }
              `)
              break
          }
        }
      }

      return code.join('\n')
    },
    // 生成vue代码
    createVueCode () {
      return `
        <template>
          <div>
            <k-form-build
              :value="jsonData"
              ${(
                this.dictDynamicKeys.length ||
                this.funDynamicKeys.length ||
                this.dataDynamicKeys.length
              ) ? `:dynamicData="dynamicData"` : ''}
              ref="KFB"
            />
            <!-- 底部操作栏目 -->
            <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? \`calc(100% - \${sidebarOpened ? 256 : 80}px)\` : '100%'}">
              <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
              <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
            </footer-tool-bar>
          </div>
        </template>
        <script>
          ${this.createImportsCode()}
            export default {
              name: \'${this.exportFileName}\',
              ${this.createVueMixinsAttrCode()}${this.createVueDataAttrCode()}${this.createVueComputedAttrCode()}${this.createVueMethodsAttrCode()}
            }
        <\/script>
      `
    }
  }
}
</script>
