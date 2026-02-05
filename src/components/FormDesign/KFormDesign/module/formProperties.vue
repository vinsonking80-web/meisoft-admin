<template>
  <div class="properties-centent kk-checkbox">
    <div class="head-title">
      表单属性设置
    </div>
    <div class="properties-body">
      <a-form>
        <a-form-item
          v-if="typeof config.layout !== 'undefined'"
          label="表单布局"
        >
          <a-radio-group buttonStyle="solid" v-model="config.layout">
            <a-radio-button value="horizontal">水平</a-radio-button>
            <a-radio-button value="vertical">垂直</a-radio-button>
            <a-radio-button value="inline">行内</a-radio-button>
          </a-radio-group>
        </a-form-item>
        <a-form-item label="labelCol（水平布局生效）">
          <div class="change-col-box">
            <a-slider
              id="label-col-slider"
              :max="24"
              :min="0"
              v-model="config.labelCol.span"
              @change="config.wrapperCol.span = 24 - config.labelCol.span"
            />
          </div>
        </a-form-item>
        <a-form-item label="wrapperCol（水平布局生效）">
          <div class="change-col-box">
            <a-slider
              id="wrapper-col-slider"
              :max="24"
              :min="0"
              v-model="config.wrapperCol.span"
              @change="config.labelCol.span = 24 - config.wrapperCol.span"
            />
          </div>
        </a-form-item>
        <a-form-item label="预览模态框宽度">
          <a-input-number style="width:100%;" v-model="previewOptions.width" />
        </a-form-item>
        <a-form-item label="表单CSS">
          <a-input v-model="config.customStyle" />
        </a-form-item>
        <a-form-item label="表单属性">
          <kCheckbox
            v-if="typeof config.hideRequiredMark !== 'undefined'"
            v-model="config.hideRequiredMark"
            label="隐藏必选标记"
          />
        </a-form-item>
        <a-form-item>
          <span slot="label">
            提交接口路径&nbsp;
            <a-tooltip title="此路径为接口文件定义路径">
              <a-icon type="question-circle-o" />
            </a-tooltip>
          </span>
          <a-input placeholder="例如：@/api/xxx/xxx" v-model="config.apiPath"/>
        </a-form-item>
        <a-form-item>
          <span slot="label">
            提交接口路径&nbsp;
            <a-tooltip title="接口文件导出的接口名">
              <a-icon type="question-circle-o" />
            </a-tooltip>
          </span>
          <a-input placeholder="例如：xxxxx" v-model="config.apiName"/>
          <a-button type="dashed" block @click="addService">添加接口</a-button>
        </a-form-item>
        <a-form-item label="导出文件名">
          <a-input v-model="config.exportFileName" />
        </a-form-item>
        <a-form-item label="提示">
          实际预览效果请点击预览查看
        </a-form-item>
      </a-form>
    </div>
    <service-select-list ref="serviceSelect" @change="handleSrviceSelect" :type="'checkbox'"/>
    <fields-panel
      v-model="fieldsPanelVisible"
      v-if="accessAddress"
      :accessAddress="accessAddress"
      @confirm="handleFieldsConfirm"
    />
  </div>
</template>
<script>
/*
 * author kcz
 * date 2019-11-20
 * description 表单属性设置面板组件
 */
import kCheckbox from "../../KCheckbox/index.vue";
import { getFileNameByPath } from "../config/utils";
import ServiceSelectList from "@views/components/service/ServiceSelectList";
import fieldsPanel from './fieldsPanel'

export default {
  name: "formProperties",
  components: {
    kCheckbox,
    ServiceSelectList,
    fieldsPanel
  },
  props: {
    config: {
      type: Object,
      required: true
    },
    previewOptions: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      fieldsPanelVisible: false,
      accessAddress: ''
    }
  },
  methods: {
    addService () {
      this.$refs.serviceSelect.open()
    },
    // 处理接口
    handleSrviceSelect(selectedRows) {
      if (selectedRows[0]) {
        let apiPath = selectedRows[0].accessAddress,
          apiName = getFileNameByPath(apiPath);

        this.fieldsPanelVisible = true;
        this.accessAddress = apiPath;

        // 去除接口名
        apiPath = apiPath.replace(new RegExp(`/${apiName}$`), '')

        this.$set(this.config, 'apiPath', `@/api${apiPath}`);
        this.$set(this.config, 'apiName', apiName);
      }
    },
    // 处理字段选择
    handleFieldsConfirm (formListConfig) {
      this.$emit('setList', formListConfig)
    }
  }
};
</script>
<style lang="less" scoped>
.change-col-box {
  > div {
    padding: 5px;
    display: flex;
    > label {
      text-align: right;
      padding-right: 8px;
      display: block;
      font-size: 16px;
      width: 45px;
    }
  }
}
</style>
