<template>
  <div>
    <a-card class="pro-card" title="问题详情">
      <detail-list>
        <detail-item-list term="企业名称">{{question.corpName}}</detail-item-list>
        <detail-item-list term="模块名称">{{question.moduleName}}</detail-item-list>
        <detail-item-list term="要求完成时间">{{question.claimEndDate}}</detail-item-list>
        <detail-item-list term="提交人">{{question.submitPersonName}}</detail-item-list>
        <detail-item-list term="安排人">{{question.planPersonName}}</detail-item-list>
        <detail-item-list term="经办人">{{question.handlePersonName}}</detail-item-list>
      </detail-list>

      <a-row>
        <a-col :span="24">
          <a-form-item label="问题描述">
            {{question.descr}}
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-form-item label="首页图片">
            <upload listType="picture-card" :allowRemove="false" :allowUpload="false" :fileList="question.attachs"/>
          </a-form-item>
        </a-col>
        <a-col :span="24">
          <a-form-item label="处理结果">
            {{question.result}}
          </a-form-item>
        </a-col>
      </a-row>
    </a-card>

    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <div class="pro-button-group">
        <a-popconfirm @confirm="handlePass" okText="是" cancelText="否">
          <template slot="title">
            <p>确认通过吗?</p>
          </template>
          <a-button type="primary" :loading="loading">通过</a-button>
        </a-popconfirm>
        <a-popconfirm @confirm="handleBack" okText="是" cancelText="否">
          <template slot="title">
            <p>确认打回吗?</p>
          </template>
          <a-button type="primary" :loading="loading">打回</a-button>
        </a-popconfirm>
        <a-button @click="handleGoBack">返回</a-button>
      </div>
    </footer-tool-bar>
  </div>
</template>

<script>
import { DetailList } from '@/components'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import { attachsToString, attachsToJson, pick } from '@/utils/util'
import { mapGetters } from 'vuex'
import Upload from '@/views/components/upload/Upload'
import { passQuestion, backQuestion, getQuestionById } from '@/api/office/question'

export default {
  name: 'QuestionCheck',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    DetailList,
    DetailItemList: DetailList.Item,
    FooterToolBar,
    Upload
  },
  computed: {
    ...mapGetters(['questionStatusOpts', 'questionStatusEnum'])
  },
  mounted () {
    let {questionId} = this.$route.query;
    if (questionId) {
      getQuestionById(questionId).then(res => {
        if (res.data) {
          if (typeof res.data.attachs == 'string') {
            res.data.attachs = attachsToJson(res.data.attachs)
          }
          this.question = res.data
        }
      })
    }
  },
  data () {
    return {
      loading: false,
      question: {}
    }
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    handlePass () {
      this.loading = true
      passQuestion({questionId: this.question.questionId, version: this.question.version}).then(res => {
        this.$notification.success({
          message: '成功',
          description: `问题检查成功`
        })
        this.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.loading = false
        console.log('passQuestion catch ', err)
      })
    },
    handleBack () {
      this.loading = true
      backQuestion({questionId: this.question.questionId, version: this.question.version}).then(res => {
        this.$notification.success({
          message: '成功',
          description: `问题检查成功`
        })
        this.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.loading = false
        console.log('backQuestion catch ', err)
      })
    }
  }
}
</script>
