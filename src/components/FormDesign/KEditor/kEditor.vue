<template>
  <quill-editor
    :value="value"
    ref="vueQuillEditor"
    :class="{ chinesization: record.options.chinesization }"
    :options="editorOption"
    :disabled="record.options.disabled || parentDisabled"
    @blur="onEditorBlur($event)"
    @focus="onEditorFocus($event)"
    @change="onEditorChange($event)"
  >
  </quill-editor>
</template>
<script>
import QuillEditor from "@/components/Editor/QuillEditor";

export default {
  name: "editor",
  props: ["value", "record", "parentDisabled"],
  components: { QuillEditor },
  data() {
    return {
      editorOption: {
        placeholder: this.record.options.placeholder
      }
    };
  },
  methods: {
    onEditorBlur() {}, // 失去焦点事件
    onEditorFocus() {}, // 获得焦点事件
    onEditorChange(html) {
      this.$emit("change", html);
    }
  }
};
</script>
