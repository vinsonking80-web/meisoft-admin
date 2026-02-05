<template>
    <a-modal
      title="文件上传"
      style="top: 200px;"
      :width="500"
      :destroyOnClose="true"
      v-model="visible"
      @ok="handleOk">
      <a-upload
        name="file"
        listType="picture-card"
        class="avatar-uploader"
        :showUploadList="true"
        :action="fileUpliadApi"
        :beforeUpload="beforeUpload"
        @change="handleChange">
        <div>
          <a-icon :type="avatarLoading ? 'loading' : 'plus'" />
          <div class="ant-upload-text">点击上传</div>
        </div>
      </a-upload>
    </a-modal>
</template>

<script>

export default {
  name: 'FileUpload',
  data () {
    return {
      fileUrl: '',
      filePath: '',
      visible: false,
      avatarLoading: false,
      fileUpliadApi: process.env.VUE_APP_FILE_API + '/upload?output=json'
    }
  },
  methods: {
    handleOk () {
      if (this.fileUrl !== '' && !this.avatarLoading) {
        this.close()
        this.$emit('change', { fileUrl: this.fileUrl, filePath: this.filePath })
      }
    },
    handleChange (info) {
      if (info.file.status === 'uploading') {
        this.avatarLoading = true
        return
      }
      if (info.file.status === 'done') {
        this.fileUrl = info.file.response.url
        this.filePath = info.file.response.path
        this.avatarLoading = false
      }
    },
    beforeUpload (file) {
      console.log('beforeUpload', file)
      return true
    },
    open () {
      this.visible = true
    },
    close () {
      this.visible = false
    }
  }
}
</script>

<style>
  .amap-wrapper {
    height: 550px;
  }
  .search-box {
    top: 100px;
    left: 120px;
  }
</style>