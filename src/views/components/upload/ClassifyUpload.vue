<template>
  <div class="pro-classify-upload" :class="{isSingle: isSingleCategory, allowUpload}">
    <div class="upload" v-if="allowUpload">
      <a-button @click="onShowUpload" icon="upload">上传文件</a-button><slot></slot>
    </div>
    <div class="attchs">
      <ul>
        <li v-for="(at, index) in attchs">
          <div class="categoryName">{{getCategoryName(index, at.category)}}</div>
          <div class="categoryContent">
            <div class="records">
              <upload
                :allowUpload="false"
                :allowRemove="allowRemove"
                v-model="at.fileRecords"
                :remove="handleRemoveFile"
              />
              <slot
                class="extract"
                name="extract"
                :attchs="attchs"
                :attch="at"
                :category="at.category"
                :fileRecord="at.fileRecords"
              />
            </div>
          </div>
        </li>
      </ul>
    </div>
    <a-modal
      @ok="handleUploadRes"
      title="上传文件"
      v-model="showUpload"
      v-if="allowUpload"
      :width="550"
    >
      <a-form :form="form">
        <a-row>
          <a-col :span="24">
            <a-from-item :colon="false" v-if="localCategoryOpts.length === 1" style="margin-bottom: 0;">
              <slot name="label" slot="label">
                <span style="margin-left: 10px">文件类型：{{localCategoryOpts[0].name}}</span>
              </slot>
            </a-from-item>
            <a-form-item label="选择文件类型" v-show="localCategoryOpts.length > 1">
              <a-select
                @change="clearAttach"
                placeholder="请选择"
                :disabled="localCategoryOpts.length === 1"
                v-decorator="[
                  'category', {
                    rules: [{required: true, message: '请选择文件类型'}]
                  }
                ]"
                style="width: 200px"
                showSearch
                optionFilterProp="children"
              >
                <a-select-option
                  :key="opt.value"
                  v-for="opt in localCategoryOpts"
                >{{opt.name}}</a-select-option>
              </a-select>
            </a-form-item>
            <upload-in-form
              :required="true"
              :disabled="!form.getFieldValue('category')"
              :maxFileSize="getMaxFileSizeByCategory()"
              :includesFileSuffix="getIncludesFileSuffixByCategory()"
              label="文件选择"
              prop="fileRecords"
              v-bind="$attrs"
            />
            <div v-if="form.getFieldValue('category')" class="pro-alert">
              <div class="pro-alert-tip"><a-icon type="question-circle-o"/>当前文件类型上传要求</div>
              <div class="pro-alert-item">
                <span class="alert-item suffix"><span>文件格式：</span><span class="content">{{getIncludesFileSuffixText()}}</span></span>
                <span class="alert-item num"><span>总文件数量：</span><span class="content">{{getMaxFileNumText()}}</span></span>
                <span class="alert-item size"><span>单个文件大小：</span><span class="content">{{getMaxFileSizeText()}}</span></span>
              </div>
            </div>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>

  import Upload from '@/views/components/upload/Upload'
  import UploadInForm from '@/views/components/upload/UploadInForm'
  import { mapGetters } from 'vuex'
  import { mixinDictionary } from '@/utils/mixin'
  import { hasProp, bytesToSize } from '@/utils/util'

  export default {
    name: 'ClassifyUpload',
    mixins: [mixinDictionary],
    model: {
      prop: 'fileList',
      event: 'change'
    },
    data() {
      return {
        showUpload: false,
        form: this.$form.createForm(this),
        attchs: [],
        localCategoryOpts: [],
        categoryOpts: [],
        categoryOptsMap: {},
        formItemProps: {
          colon: false
        }
      }
    },
    props: {
      rule: Object,
      fileList: Array,
      allowUpload: {
        type: Boolean,
        default: false
      },
      category: [String, Array],
      isSingleCategoryDetail: {
        type: Boolean,
        default: false
      },
      // 最大的文件上传大小
      maxFileSize: Number,
      // 最大文件数量
      maxFileNum: Number,
      // 要求上传文件后缀
      includesFileSuffix: Array
    },
    components: {
      UploadInForm, Upload
    },
    computed: {
      ...mapGetters({
        globalMaxFileSize: 'maxFileSize'
      }),
      allowRemove() {
        return this.allowUpload;
      }
    },
    created () {
      let dictionaryQueryDefine = {
        '0033': 'categoryOpts'
      }
      let categorys = Object.keys(dictionaryQueryDefine);
      // 获取附件类型
      this.getDictionaryCache(categorys, dictionaryQueryDefine, true).then(this.setCategoryOpts)
    },
    methods: {
      // 获取指定的附件类型
      getFixedCategorys() {
        let categorys = [];
        if (typeof this.category == 'string') {
          categorys = [this.category]
        }else if (Array.isArray(this.category)) {
          categorys = this.category;
        }
        return categorys;
      },
      // 设置附件类型
      setCategoryOpts() {
        // 指定类型
        let categorys = this.getFixedCategorys();
        // 分类过滤
        if (categorys.length) {
          this.localCategoryOpts = this.categoryOpts(category => categorys.includes(category.value))
        }else {
          this.localCategoryOpts = this.categoryOpts;
        }
      },
      // 根据类型获取允许上传的文件大小
      getMaxFileSizeByCategory() {
        let rule = this.rule || {}, category = this.form.getFiledValue('category'), maxFileSize;
        if (rule[category] && rule[category].maxFileSize) {
          maxFileSize = rule[category].maxFileSize;
        }else if (this.maxFileSize) {
          maxFileSize = this.maxFileSize;
        }else if (this.globalMaxFileSize) {
          maxFileSize = this.globalMaxFileSize;
        }
        return maxFileSize;
      },
      // 根据类型获取允许上传的文件数量
      getMaxFileNumByCategory() {
        let rule = this.rule || {}, category = this.form.getFiledValue('category'), maxFileNum;
        // 如果有针对类型的文件数量要求
        if (rule[category] && rule[category].maxFileNum) {
          maxFileNum = rule[category].maxFileNum;
        }else if (this.maxFileNum) {
          // 如果有全局的文件数量要求
          maxFileNum = this.maxFileNum;
        }
      },
      // 根据类型获取允许上传的文件格式
      getIncludesFileSuffixByCategory() {
        let rule = this.rule || {}, category = this.form.getFiledValue('category'), includesFileSuffix;
        // 如果有针对类型的文件格式要求
        if (rule[category] && rule[category].includesFileSuffix) {
          includesFileSuffix = rule[category].includesFileSuffix;
        }else if (this.includesFileSuffix) {
          // 如果有全局的文件格式要求
          includesFileSuffix = this.includesFileSuffix;
        }
        return includesFileSuffix;
      },
      clearAttach() {
        this.form.resetFields(['fileRecords']);
      },
      getMaxFileSizeText() {
        let maxFileSize = this.getMaxFileSizeByCategory();
        // 如果有针对类型的文件大小要求
        if (maxFileSize) {
          return '不超过' + bytesToSize(maxFileSize);
        }else {
          return '无要求';
        }
      },
      getMaxFileNumText() {
        let maxFileNum = this.getMaxFileNumByCategory();
        // 如果有针对类型的文件大小要求
        if (maxFileNum) {
          return '不超过' + maxFileNum;
        }else {
          return '无要求';
        }
      },
      getIncludesFileSuffixText() {
        let includesFileSuffix = this.getIncludesFileSuffixByCategory();
        // 如果有针对类型的文件数量要求
        if (Array.isArray(includesFileSuffix) && includesFileSuffix.length) {
          return includesFileSuffix.join('，');
        }else {
          return '无要求'
        }
      },
      getCategoryName(index, category) {
        if (this.categoryOptsMap[category]) {
          return `${index+1}.${this.categoryOptsMap[category].name}`
        }else {
          return ''
        }
      },
      onShowUpload() {
        this.showUpload = true;
        this.$nextTick(()=> {
          this.form.resetFields();
          if (this.localCategoryOpts.length === 1) {
            this.form.setFieldsValue({category: this.localCategoryOpts[0].value})
          }
        })
      },
      getFileNumByCategory(category, fileRecords=[]) {
        let categoryRecords = this.attchs.filter(at => at.category === category);
        if (Array.isArray(categoryRecords)) {
          let categoryRecordsLength = (categoryRecords[0] && Array.isArray(categoryRecords[0].fileRecords)) ? categoryRecords[0].fileRecords.length : 0;
          return categoryRecordsLength + fileRecords.length;
        }else {
          return 0;
        }
      },
      validRule(category, fileRecords) {
        if (this.rule) {
          let categoryRule = this.rule[category] || {}, validMsg = [];
          // 如果文件数量超过允许的数量
          if (categoryRule.maxFileNum && this.getFileNumByCategory(category, fileRecords) > categoryRule.maxFileNum) {
            validMsg.push(
              <p>
                <span style={{color: 'red'}}>{`${this.categoryOptsMap[category].name}`}</span>最多共上传
                <span style={{color: 'red'}}>{categoryRule.maxFileNum}</span>个文件
              </p>
            )
            return validMsg.length ? validMsg : false;
          }
        }else {
          return  false;
        }
      },
      // 处理删除文件
      handleRemoveFile(file) {
        let attchs = this.attchs.map(attch => {
          if (Array.isArray(attch.fileRecords)) {
            attch.fileRecords = attch.fileRecords.filter(({fileUid}) => fileUid !== file.uid)
          }
          return attch;
        }).filter(attch => Array.isArray(attch.fileRecords) && attch.fileRecords.length);
        if (!hasProp(this, 'fileList')) {
          this.attchs = attchs;
        }else {
          this.$emit('change', attchs)
        }
        return false;
      },
      // 处理按类型上传文件的结果
      handleUploadRes() {
        this.form.validateFileds((errors, values) => {
          if (!errors) {
            let {category, fileRecords} = values,
              validMsg = this.validRule(category, fileRecords);
            if (!validMsg) {
              let attchs = [...this.attchs];
              fileRecords = fileRecords.map(file => ({...file, category}));
              if (attchs.map(({category}) => category).includes(category)) {
                attchs = attchs.map(at => {
                  if (at.category === category) {
                    return {...at, fileRecords: {...at.fileRecords, ...fileRecords}}
                  }else {
                    return at;
                  }
                })
              }else {
                attchs.push({fileCategory: true, category, fileRecords})
              }
              if (!hasProp(this, 'fileList')) {
                this.attchs = attchs;
              }else {
                this.$emit('change', attchs)
              }
              this.showUpload = false;
            }else {
              this.$notification.warn({
                message: '提醒',
                description: <div>{validMsg}</div>
              })
            }
          }
        })
      },
      // 是否是单一附件类型上传
      isSingleCategory() {
        return this.isSingleCategoryDetail || this.getFixedCategorys().length === 1;
      }
    },
    watch: {
      fileList: {
        handler(value) {
          if (Array.isArray(value)) {
            this.attchs = value;
          }
        },
        deep: true,
        immediate: true
      },
      category() {
        this.setCategoryOpts();
      }
    }
  }
</script>

<style lang="less" scoped>
  .pro-alert {
    padding: 4px 11px;
    background: #f2f4f5;
    border: 1px solid #eeeeee;
    border-radius: 3px;
    .pro-alert-tip {
      .antion {
        color: #777777;
      }
      font-size: 12px;
      margin-bottom: 4px;
    }
    .pro-alert-item {
      display: flex;
      justify-content: space-between;
      .alert-item {
        flex: auto;
        font-size: 12px;
        display: flex;
        align-items: stretch;
        .content {
          color: red;
          word-break: break-all;
        }
        &.suffix {
          span:first-child {
            flex: 0 0 60px;
          }
        }
        &.num {
          flex: 1 0 110px;
        }
        &.size {
          flex: 1 0 170px;
        }
        &+.alert-item {
          margin-left: 4px;
        }
      }
    }
  }
  .pro-classify-upload {
    .attchs {
      ul {
        margin: 12px 0 0;
        padding: 0;
        list-style: none;
        li {
          &+li {
            margin-top: 12px;
          }
          .categoryName {
            margin-bottom: 0;
            line-height: 1.4;
          }
          .categoryContent {
            display: flex;
            max-width: 300px;
            .records {
              flex: 1 0 50%;
              overflow: hidden;
              text-overflow: ellipsis;
            }
            .extract {
              flex: 0 0 auto;
            }
          }
        }
      }
    }
    &:not(.allowUpload),
    &:not(:empty) {
      .attchs ul {
        margin-top: 0;
      }
    }

    /deep/ .ant-upload-list-item {
      display: flex;
      .ant-upload-list-item-info {
        flex: 1 0 50%;
        overflow: hidden;
        -ms-text-overflow: ellipsis;
        text-overflow: ellipsis;
      }
      .anticon-close {
        flex: 0 0 20px;
        position: relative;
        color: #c70019;
        height: 22px;
        line-height: 22px;
        top: 2px;
        right: 0;
        font-size: 16px;
        font-weight: bold;
      }
    }
    &.isSingle {
      .attchs {
        ul {
          li {
            margin-top: auto;
            .categoryName {
              display: none;
            }
          }
        }
      }
    }
  }
</style>