<template>
  <a-input
    style="width: 100%"
    :placeholder="placeholder"
    :value="value"
    :disabled="disabled"
    :read-only="readOnly"
    @click="showInput"
  />
</template>

<script>

export default {
  name: 'SelectView',
  inject: ['instStore'],
  computed: {
    value () {
      let {
        selected, rowLabelKey
      } = this.instStore;
      if (Array.isArray(selected)) {
        return selected.map(item => item[rowLabelKey]).join('，')
      }
      return ''
    },
    showInput () {
      return this.instStore.showInput
    },
    placeholder () {
      return this.instStore.placeholder
    },
    disabled () {
      return this.instStore.disabled
    },
    readOnly () {
      return this.instStore.readOnly
    }
  }
}
</script>

<style scoped>

</style>