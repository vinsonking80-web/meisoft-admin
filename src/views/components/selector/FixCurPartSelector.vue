<template>
  <a-select
    mode="multiple"
    v-model="localValue"
    placeholder="请选择发起人相关"
  >
    <a-select-option v-for="d in data" :key="d.participantId">
      {{ d.name }}
    </a-select-option>
  </a-select>
</template>

<script>

import vModel from '@/mixins/vModel'
import { listBpmFixCurrentParticipans } from '@/api/iam/role'

export default {
  name: 'UserSelector',
  mixins: [vModel],
  data() {
    return {
      data: []
    };
  },
  mounted () {
    listBpmFixCurrentParticipans({}).then(res => {
      this.data = res.data;
    }).catch(e => {
      console.error('catch listBpmFixCurrentParticipans')
    })
  }
}
</script>

<style scoped>

</style>