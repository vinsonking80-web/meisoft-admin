<template>
  <div>
    <a-card class="pro-card" title="基本信息">
      <detail-list>
        <detail-item-list term="新闻标题">{{data.title}}</detail-item-list>
        <detail-item-list term="发布状态">{{data.status}}</detail-item-list>
        <detail-item-list term="发布日期">{{data.createTime}}</detail-item-list>
      </detail-list>
      <a-row>
        <a-col :span="24">
          <a-form-item label="新闻内容">
            <div class="quill-editor">
              <div class="ql-container ql-snow">
                <div class="ql-editor">
                  <div v-html="data.content"></div>
                </div>
              </div>
            </div>
          </a-form-item>
        </a-col>
      </a-row>
      <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
        <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
      </footer-tool-bar>
    </a-card>
  </div>
</template>

<script>

import { DetailList } from '@/components'
import { mixin, mixinDevice } from '@/utils/mixin'
import FooterToolBar from '@/components/FooterToolbar'
import { getNewsById } from '@/api/office/news'
import {attachsToJson} from '@/utils/util'
import { STable } from '@/components'
import { signToAddress } from '@/utils/richTextUtils'

export default {
  name: 'NewsDetail',
  mixins: [mixin, mixinDevice],
  components: {
    DetailList,
    DetailItemList: DetailList.Item,
    FooterToolBar,
    STable
  },
  data() {
    return {
      data: {}
    }
  },
  mounted () {
    let {newsId} = this.$route.query;
    if (newsId) {
      getNewsById(newsId).then(res => {
        if (res.data) {
          if (res.data.status) {
            res.data.status = res.data.status.descr;
          }
          res.data.content = signToAddress(res.data.content);
          this.data = res.data;
        }
      })
    }
  },
  methods: {
    handleGoBack () {
      this.$router.back();
    }
  }
}
</script>

<style scoped>

</style>