<template>
  <div>
    <div class="notice">
      <a-icon type="exclamation-circle" style="margin-right: 6px"/>
      可在下方拖动处理人会签顺序
    </div>
    <a-divider style="margin: 8px 0 8px 0"/>
    <draggable v-model="localValue">
      <a-tag :key="i" v-for="i in localValue" closable @close="handleClose(i)">{{ participantNames[i] || '无名' }}</a-tag>
    </draggable>
  </div>
</template>

<script>

import draggable from 'vuedraggable';
import vModel from '@/mixins/vModel';

export default {
  name: 'BpmParticipantCheckeds',
  components: {
    draggable
  },
  props: {
    // 任务参与者
    taskParticipants: {
      type: Array,
      default: () => ([])
    }
  },
  computed: {
    participantNames () {
      const participantNames = {};
      for (let i = 0; i < this.taskParticipants.length; i++) {
        const taskParticipant = this.taskParticipants[i];
        participantNames[taskParticipant.value] = taskParticipant.label;
      }
      return participantNames;
    }
  },
  mixins: [vModel],
  methods: {
    handleClose (value) {
      const localValue = this.localValue.filter(i => i !== value);
      this.localValue = localValue;
    }
  }
};
</script>

<style scoped lang="less">
  /deep/ .notice {
    color: #666666;
    font-size: 12px;
    margin: 18px 0 8px 0;
  }
</style>
