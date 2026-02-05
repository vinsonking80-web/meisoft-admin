<template>
	<chart :options="options" />
</template>

<script>
import Chart from './Chart';

export default {
  ECharts: Chart.ECharts,
  name: 'BarChart',
  components: { Chart },
  props: {
    tooltip: {
      type: Object,
      default: () => ({
        trigger: 'axis',
        axisPointer: { type: 'shadow' }
      })
    },
    xAxis: {
      type: Array,
      default: () => []
    },
    yAxis: {
      type: Array,
      default: () => []
    },
    grid: {
      type: Object,
      default: () => ({
        top: '30px',
        left: 0,
        right: 0,
        bottom: '15px',
        containLabel: true
      })
    },
    series: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    options () {
      return {
        tooltip: this.tooltip,
        grid: this.grid,
        xAxis: this.xAxis,
        yAxis: this.yAxis,
        series: this.series,
        ...this.$attrs
      };
    }
  }
};
</script>

<style scoped></style>
