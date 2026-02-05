<template>
  <a-icon v-if="isExtend" :component="coreIcons[name]" @click="$emit('click')" v-bind="$attrs"/>
  <a-icon v-else-if="name" :type="name" @click="$emit('click')" v-bind="$attrs"/>
</template>

<script>

import { iconMap, coreIcons } from './icons'

export default {
  name: 'Icon',
  props: {
    name: String
  },
  data() {
    return {
      coreIcons
    }
  },
  computed: {
    // 是否是扩展的
    isExtend () {
      let icon = iconMap.get(this.name);
      return icon && icon.extend
    }
  }
}
</script>

<style scoped>

</style>