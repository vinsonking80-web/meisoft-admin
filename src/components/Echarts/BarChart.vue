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
    color: {
      type: Object,
      default: () =>
        new Chart.ECharts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: '#3E86FF'
          },
          {
            offset: 1,
            color: '#5655E6'
          }
        ])
    },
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
        color: this.color,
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
