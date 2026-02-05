<template>
  <span>
    <a-upload
      class="pro-upload"
      :class="{'picture-siz-small': pictureSize === 'small'}"
      :headers="headers"
      :action="uploadApi"
      :beforeUpload="handleBeforeUpload"
      :fileList="localFileList"
      :multiple="multiple"
      :listType="listType"
      :showUploadList="_showUploadList"
      :remove="remove"
      v-on="dynamicEvent"
      :style="!allowUploadCheck ? {position: 'relative', top: '-3px'} : ''"
    >
      <div v-if="listType === 'picture-card' && allowUploadCheck">
        <a-icon type="plus" />
        <div class="ant-upload-text">{{text}}</div>
      </div>
      <a-button ref="uploadBtn" icon="upload" :disabled="disabled" v-else-if="allowUploadCheck">{{text}}</a-button>
      <slot></slot>
    </a-upload>
    <a-modal v-model="previewVisible" :footer="null">
      <img alt="preview" style="width: 100%" :src="previewImage" />
    </a-modal>
  </span>
</template>

<script>

  import { mapGetters } from 'vuex'
  import { bytesToSize } from '@/utils/util'
  import Vue from 'vue'
  import { ACCESS_TOKEN } from '@/store/mutation-types'

  let mixinUpload = {
    props: {
      // 最大的文件上传大小
      maxFileSize: Number,
      // 最大文件数量
      maxFileNum: Number,
      // 限制上传文件后缀
      includesFileSuffix: Array,
      // 是否批量上传
      multiple: {
        type: Boolean,
        default: false
      },
      // 内建格式
      listType: {
        type: String,
        default: 'text'
      },
      // 图片大小
      pictureSize: {
        type: String,
        default: 'default',
        validator: function (value) {
          return ['default', 'small'].indexOf(value) !== -1
        }
      },
      text: {
        type: String,
        default: '上传文件'
      },
      // 允许上传
      allowUpload: {
        type: Boolean,
        default: true
      },
      // 允许删除
      allowRemove: {
        type: Boolean,
        default: true
      },
      showUploadList: {
        type: Boolean,
        default: true
      },
      // 禁用上传
      disabled: {
        type: Boolean,
        default: false
      },
      //允许携带请求头
      isHeaders: {
        type: Boolean,
        default: false
      },
      //自定义上传地址
      customFileUploadApi: String,
      // 是否返回response内容
      isBackRes: {
        type: Boolean,
        default: false
      }
    }
  }

  export default {
    name: 'Upload',
    model: {
      prop: 'fileList',
      event: 'change'
    },
    mixins: [mixinUpload],
    data() {
      const token = Vue.ls.get(ACCESS_TOKEN);
      return {
        localFileList: [],
        // 本地上传的文件数量
        localUploadFileNum: 0,
        previewImage: '',
        previewVisible: false,
        headers: this.isHeaders ? {
          'Response-Wrapper': true,
          [token.tokenName]: token.tokenValue
        } : {}
      }
    },
    props: {
      // 附件列表
      fileList: [Array, String],
      // 删除方法
      remove: Function
    },
    computed: {
      ...mapGetters({
        fileUploadApi: 'fileUploadApi',
        excludesFileSuffix: 'excludesFileSuffix',
        globalMaxFileSize: 'maxFileSize'
      }),
      _showUploadList() {
        if (this.showUploadList) {
          return {
            showPreview: true,
            showRemoveIcon: this.allowRemove
          }
        }else {
          return this.showUploadList;
        }
      },
      uploadApi() {
        return this.customFileUploadApi || this.fileUploadApi
      },
      dynamicEvent() {
        return {
          change: this.handleChange,
          ...this.listType === 'picture-card' ? {preview: this.handlePreview} : {}
        }
      },
      allowUploadCheck() {
        if (this.maxFileNum) {
          return this.allowUpload && this.localFileList.length < this.maxFileNum
        }else {
          return this.allowUpload
        }
      }
    },
    methods: {
      openUpload () {
        this.$refs.uploadBtn && this.$refs.uploadBtn.$el.click()
      },
      warningSpan(text) {
        return (
          <span style={{
            color: 'red', fontWidth: 500, whiteSpace: 'normal', wordBreak: 'break-all'
          }}>{text}</span>
        )
      },
      // 验证上传规则
      validateUploadRules(file) {
        let {name, size, status} = file;

        // 如果是删除操作，则不验证
        if (status === 'remove' || status === 'removed') {
          return;
        }

        // 验证文件名
        if (name.indexOf(',') !== -1) {
          return {
            message: '非法的文件名称'
          }
        }

        // 验证上传文件数量
        if (typeof this.maxFileNum == 'number' && this.localUploadFileNum > this.maxFileNum) {
          return {
            message: '上传文件数量限制',
            description: h=> {
              return (
                <span>
                  最多上传{this.warningSpan(this.maxFileNum)}个文件
                </span>
              )
            }
          }
        }

        // 得到后缀与最大的文件大小
        let suffix = name.split('.').slice(-1)[0],
          maxSize = this.maxFileSize || this.globalMaxFileSize;

        // 验证文件大小
        if (maxSize && size > maxSize) {
          return {
            message: '上传文件大小限制',
            description: h=> {
              return (
                <span>
                  {this.warningSpan(name)}的大小为{this.warningSpan(bytesToSize(size))},
                  最大上传{this.warningSpan(bytesToSize(maxSize))}
                </span>
              )
            }
          }
        }else if (
          Array.isArray(this.includesFileSuffix) &&
          this.includesFileSuffix.length &&
          !this.includesFileSuffix.includes(suffix.toLowerCase())
        ) {
          // 验证只能上传的文件后缀
          return {
            message: '上传文件类型限制',
            description: h => {
              return (
                <span>
                  只能上传：{this.warningSpan(this.includesFileSuffix.toString())}类型文件
                </span>
              )
            }
          }
        }else if (
          Array.isArray(this.excludesFileSuffix) &&
          this.excludesFileSuffix.length &&
          this.excludesFileSuffix.includes(suffix.toLowerCase())
        ) {
          // 验证禁止上传的文件类型后缀
          return {
            message: '上传文件类型限制',
            description: h => {
              return (
                <span>
                  {this.warningSpan('不能上传非法类型文件')}
                </span>
              )
            }
          }
        }

        this.localUploadFileNum += 1;
      },
      // 处理上传之前，做验证，按规则拦截上传
      handleBeforeUpload(file) {
        return !this.validateUploadRules(file)
      },
      // 处理文件列表发生改变
      handleChange(info) {
        this.$nextTick(()=> {
          let error = this.validateUploadRules(info.file);
          if (error) {
            this.$notification.warn(error);
          }else {
            let {status, response = '', uid} = info.file, fileList = [], errorNameList = [];
            // 过滤未上传成功的文件及过滤多余的字段
            info.fileList.map(({status, name, response, size, uid, path}, index) => {
              if (status === 'error') {
                errorNameList.push(name)
              }else if (response && response.code !== 0 && this.customFileUploadApi) {
                this.$notification.warn({
                  message: '提醒',
                  description: <div>{response.msg}</div>
                });
              }else {
                fileList = [...fileList, {
                  name, status, fileSize: size, uid, path,
                  ...response ? {
                    path: response.path
                  } : {},
                  ...this.isBackRes ? { response } : {}
                }]
              }
            });
            if (errorNameList.length) {
              this.$message.error(`${errorNameList.toString()}上传失败`)
            }
            this.$emit('change', fileList);
            // 全部上传完毕
            if (fileList.every(({status}) => status === 'done')) {
              if (response.code == 0 && this.customFileUploadApi) {
                this.$notification.info({
                  message: response.msg || '成功',
                  description: <div domPropsInnerHTML={response.data}></div>
                });
              }
              this.$emit('changeDone', fileList);
            }
          }
        })
      },
      // 处理预览
      handlePreview(file) {
        this.previewImage = file.url || file.thumbUrl;
        // this.previewVisible = true;
        this.$previewImage.startImagePreview(this.previewImage);
      },
      bindLocalFileList(fileList = []) {
        this.localFileList = fileList.map(file => {
          let {fileSize: size, uid, ..._file} = file;
          if (file.path) {
            let url;
            if (/^(http|https):\/\/([\w.]+\/?)\S*/.test(file.path)) {
              url = file.path;
            }else {
              url = process.env.VUE_APP_FILE_API + file.path;
            }
            return {
              ..._file, size, uid, url
            }
          }else {
            return {..._file, size, uid}
          }
        });
        this.localUploadFileNum = this.localFileList.length;
      }
    },
    watch: {
      fileList: {
        handler(newValue) {
          if (Array.isArray(newValue)) {
            this.bindLocalFileList(newValue)
          }else if (typeof newValue == 'string') {
            try {
              let fileList = JSON.parse(newValue);
              if (fileList) {
                this.bindLocalFileList(fileList)
              }
            }catch (e) {
              console.error(`parse error：${newValue}`)
            }
          }else {
            this.bindLocalFileList([]);
          }
        },
        deep: true,
        immediate: true
      }
    }
  }
</script>

<style lang="less" scoped>
  /deep/ .pro-upload {
    .ant-upload-list-picture-card .ant-upload-list-item-info::before {
      left: 0;
    }
    &.picture-siz-small {
      .ant-upload-list-picture-card .ant-upload-list-item {
        width: 150px;
        height: 150px;
      }
    }
  }
</style>
