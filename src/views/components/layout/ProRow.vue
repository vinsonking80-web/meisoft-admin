<template>
  <a-row v-bind="ctxProps">
    <slot></slot>
  </a-row>
</template>

<script>
export default {
  name: 'ProRow',
  inheritAttrs: false,
  computed: {
    ctxProps() {
      return {
        gutter: 48,
        ...this.$attrs
      }
    }
  }
}
</script>

<style scoped>

</style>