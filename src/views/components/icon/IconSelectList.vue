<template>
  <a-card :body-style="{padding: '24px 32px'}" :bordered="false">
    <a-modal
      title="图标选择"
      style="top: 50px;"
      :width="1024"
      v-model="visible"
      @ok="handleOk">
          <icon-selector @change="handleIconChange"/>
    </a-modal>
  </a-card>
</template>

<script>
import IconSelector from '@/components/IconSelector'

export default {
  name: 'IconSelectList',
  components: {
    IconSelector
  },
  data () {
    return {
      visible: false,
      icon: null
    }
  },
  methods: {
    handleOk () {
      if (this.icon !== null) {
        this.close()
        this.$emit('change', this.icon)
      }
    },
    handleIconChange (icon) {
      this.icon = icon
    },
    open() {
      this.visible = true
    },
    close() {
      this.visible = false
    }
  }
}
</script>
