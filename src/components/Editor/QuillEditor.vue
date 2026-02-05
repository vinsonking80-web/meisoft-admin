<template>
  <div :class="prefixCls">
    <quill-editor
      v-model="content"
      ref="myQuillEditor"
      :options="editorOption"
      @blur="onEditorBlur($event)"
      @focus="onEditorFocus($event)"
      @ready="onEditorReady($event)"
      @change="onEditorChange($event)">
    </quill-editor>
    <upload
      style="display: none;"
      :id="quillUploadId"
      isData
      v-model="fileRecords"
      @changeDone="uploadDone"
      :includesFileSuffix="['jpg','jpeg','png','gif']"
    />
  </div>
</template>

<script>

  import "./QuillEditorImageResize";
  import 'quill/dist/quill.core.css';
  import 'quill/dist/quill.snow.css';
  import 'quill/dist/quill.bubble.css';
  import { Quill, quillEditor } from 'vue-quill-editor';
  import Upload from '@/views/components/upload/Upload';
  import { _uuid } from '@/utils/util';
  import ImageResize from 'quill-image-resize-module';
  Quill.register('modules/imageResize', ImageResize);

  const toolbarOptions = [
    ['bold', 'italic', 'underline', 'strike'], // 加粗 斜体 下划线 删除线 -----['bold', 'italic', 'underline', 'strike']
    ['blockquote', 'code-block'], // 引用  代码块-----['blockquote', 'code-block']
    [{ header: 1 }, { header: 2 }], // 1、2 级标题-----[{ header: 1 }, { header: 2 }]
    [{ list: 'ordered' }, { list: 'bullet' }], // 有序、无序列表-----[{ list: 'ordered' }, { list: 'bullet' }]
    [{ script: 'sub' }, { script: 'super' }], // 上标/下标-----[{ script: 'sub' }, { script: 'super' }]
    [{ indent: '-1' }, { indent: '+1' }], // 缩进-----[{ indent: '-1' }, { indent: '+1' }]
    [{ 'direction': 'rtl' }], // 文本方向-----[{'direction': 'rtl'}]
    [{ size: ['small', false, 'large', 'huge'] }], // 字体大小-----[{ size: ['small', false, 'large', 'huge'] }]
    [{ header: [1, 2, 3, 4, 5, 6, false] }], // 标题-----[{ header: [1, 2, 3, 4, 5, 6, false] }]
    [{ color: [] }, { background: [] }], // 字体颜色、字体背景颜色-----[{ color: [] }, { background: [] }]
    [{ font: [] }], // 字体种类-----[{ font: [] }]
    [{ align: [] }], // 对齐方式-----[{ align: [] }]
    ['clean'], // 清除文本格式-----['clean']
    ['image'] // 链接、图片、视频-----['link', 'image', 'video']
  ]

  export default {
    name: 'QuillEditor',
    components: {
      quillEditor, Upload
    },
    model: {
      prop: 'value',
      event: 'change'
    },
    props: {
      prefixCls: {
        type: String,
        default: 'ant-editor-quill'
      },
      // 表单校验用字段
      value: {
        type: String
      }
    },
    data () {
      return {
        quillUploadId: `quillUpload_${_uuid()}`,
        content: this.value,
        fileRecords: [],
        editorOption: {
          placeholder: '请输入文本...',
          theme: 'snow',
          modules: {
            toolbar: {
              container: toolbarOptions,
              handlers: {
                'image': value => {
                  let quillUploadElement = document.querySelectorAll(`#${this.quillUploadId} .ant-btn`);
                  if (value && quillUploadElement) {
                    quillUploadElement[0].click();
                  } else {
                    this.quill.format('image', false);
                  }
                }
              }
            },
            imageResize: {}
          }
        }
      }
    },
    methods: {
      onEditorBlur (quill) {
      },
      onEditorFocus (quill) {
      },
      onEditorReady (quill) {
      },
      onEditorChange ({ quill, html, text }) {
        this.$emit('change', html)
      },
      uploadDone(fileRecords) {
        // 如果上传成功
        if (Array.isArray(fileRecords) && fileRecords.length === 1) {
          // 获取富文本组件实例
          let quill = this.$refs.myQuillEditor.quill;
          // 获取光标所在位置
          let length = quill.getSelection().index;
          // 插入图片，res为服务器返回的图片链接地址
          quill.insertEmbed(length, 'image', process.env.VUE_APP_FILE_API + fileRecords[0].path)
          // 调整光标到最后
          quill.setSelection(length + 1);
          // 清空上传列表
          this.fileRecords = [];
        }else {
          this.$message.error('未获取到图片或返回的数量不正确')
        }
      }
    },
    watch: {
      value (val) {
        this.content = val
      }
    }
  }
</script>

<style lang="less" scoped>
  @import url('../index.less');

  /* 覆盖 quill 默认边框圆角为 ant 默认圆角，用于统一 ant 组件风格 */
  .ant-editor-quill {
    /deep/ .ql-snow {

      line-height: 1.5;

      .ql-editor {
        min-height: 250px;
      }

      &.ql-toolbar {
        border-radius: @border-radius-base @border-radius-base 0 0;
      }

      &.ql-container {
        border-radius: 0 0 @border-radius-base @border-radius-base;
      }

      .ql-tooltip[data-mode=link]::before {
        content: "请输入链接地址:";
      }

      .ql-tooltip.ql-editing a.ql-action::after {
        border-right: 0px;
        content: '保存';
        padding-right: 0px;
      }

      .ql-tooltip[data-mode=video]::before {
        content: "请输入视频地址:";
      }

      .ql-picker.ql-size .ql-picker-label::before,
      .ql-picker.ql-size .ql-picker-item::before {
        content: '14px';
      }

      .ql-picker.ql-size .ql-picker-label[data-value=small]::before,
      .ql-picker.ql-size .ql-picker-item[data-value=small]::before {
        content: '10px';
      }

      .ql-picker.ql-size .ql-picker-label[data-value=large]::before,
      .ql-picker.ql-size .ql-picker-item[data-value=large]::before {
        content: '18px';
      }

      .ql-picker.ql-size .ql-picker-label[data-value=huge]::before,
      .ql-picker.ql-size .ql-picker-item[data-value=huge]::before {
        content: '32px';
      }

      .ql-picker.ql-header .ql-picker-label::before,
      .ql-picker.ql-header .ql-picker-item::before {
        content: '文本';
      }

      .ql-picker.ql-header .ql-picker-label[data-value="1"]::before,
      .ql-picker.ql-header .ql-picker-item[data-value="1"]::before {
        content: '标题1';
      }

      .ql-picker.ql-header .ql-picker-label[data-value="2"]::before,
      .ql-picker.ql-header .ql-picker-item[data-value="2"]::before {
        content: '标题2';
      }

      .ql-picker.ql-header .ql-picker-label[data-value="3"]::before,
      .ql-picker.ql-header .ql-picker-item[data-value="3"]::before {
        content: '标题3';
      }

      .ql-picker.ql-header .ql-picker-label[data-value="4"]::before,
      .ql-picker.ql-header .ql-picker-item[data-value="4"]::before {
        content: '标题4';
      }

      .ql-picker.ql-header .ql-picker-label[data-value="5"]::before,
      .ql-picker.ql-header .ql-picker-item[data-value="5"]::before {
        content: '标题5';
      }

      .ql-picker.ql-header .ql-picker-label[data-value="6"]::before,
      .ql-picker.ql-header .ql-picker-item[data-value="6"]::before {
        content: '标题6';
      }

      .ql-picker.ql-font .ql-picker-label::before,
      .ql-picker.ql-font .ql-picker-item::before {
        content: '标准字体';
      }

      .ql-picker.ql-font .ql-picker-label[data-value=serif]::before,
      .ql-picker.ql-font .ql-picker-item[data-value=serif]::before {
        content: '衬线字体';
      }

      .ql-picker.ql-font .ql-picker-label[data-value=monospace]::before,
      .ql-picker.ql-font .ql-picker-item[data-value=monospace]::before {
        content: '等宽字体';
      }
    }

    /deep/ .editor {
      line-height: normal !important;
      height: 500px;
    }
  }
</style>
