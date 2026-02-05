<template>
  <a-col v-bind="ctxProps">
    <slot></slot>
  </a-col>
</template>

<script>
export default {
  name: 'ProCol',
  inheritAttrs: false,
  computed: {
    ctxProps() {
      return {
        md: 8,
        sm: 24,
        ...this.$attrs
      }
    }
  }
}
</script>

<style scoped>

</style>