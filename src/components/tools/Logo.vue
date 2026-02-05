<template>
  <div class="logo">
    <router-link :to="{name:'index'}">
      <img :src="logo" alt="logo">
      <h1 v-if="showTitle">{{ title }}</h1>
    </router-link>
  </div>
</template>

<script>

  import { mixin } from '@/utils/mixin'
  import logo from '@/assets/logo.png'
  import logoCollapsed from '@/assets/logo_collapsed.png'

  export default {
    name: 'Logo',
    mixins: [mixin],
    props: {
      title: {
        type: String,
        default: '美软货运平台',
        required: false
      },
      showTitle: {
        type: Boolean,
        default: false,
        required: false
      },
      collapsible: {
        type: Boolean,
        required: false,
        default: false
      }
    },
    computed: {
      logo () {
        return this.sidebarOpened ? logo : logoCollapsed;
      }
    }
  }
</script>
