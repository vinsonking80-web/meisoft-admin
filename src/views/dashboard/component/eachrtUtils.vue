<template>
  <!-- echart子组件 -->
  <div class="bar">
    <div :id="id" class="bar_canvas"></div>
  </div>
</template>

<script>
import echarts from 'echarts'
import ECharts from '@/components/Echarts/libs';
  export default {
      ECharts,
    name: "eachrtUtils",
    props: ["propData", "id"],
    data() {
      return {
        myChart: null
      };
    },
    mounted() {
      if (this.id) {
        let myChart = ECharts.init(document.getElementById(this.id));
        this.myChart = myChart;
        this.myChart.setOption(this.propData);
      }
    }
  }
</script>

<style lang="less">
  .bar {
    width: 100%;
    height: 100%;
    position: absolute;

    .bar_canvas {
      width: 100%;
      height: 100%;
    }
  }
</style>