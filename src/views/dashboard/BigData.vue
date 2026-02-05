<template>
  <div class="BigData">
    <top-header />
    <div class="BigData_box">
      <to-left class="BigData_l"/>
      <to-main class="BigData_m"/>
      <to-right class="BigData_r"/>
    </div>
    
  </div>
</template>

<script>

import topHeader from './component/topHeader'
import toLeft from './component/toLeft'
import toMain from './component/toMain'
import toRight from './component/toRight'
import BottomCharts from './BottomCharts'

export default {
  name: 'BigData',
  components: {
    topHeader,
    toLeft,
    toRight,
    toMain
  },
  data() {
    return {
      loading: false
    }
  },
  methods: {

  }
}
</script>
<style lang="less">
.BigData{
  width: 100%;
  background: url("~@/assets//images/true.png")no-repeat;
  height: auto;
  
  .BigData_box{
    display: flex;
    padding: 0 20px;
    .BigData_l{
      flex: 1;
    }
    .BigData_r{
      flex: 1;
    }
    .BigData_m{
      width: 47%;
      margin: 0 25px;
    }
  }
  
}
</style>