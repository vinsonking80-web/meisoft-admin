<template>
	<div
		ref="charts"
		:style="chartStyle"
		class="chart"
  />
</template>

<script>

import ECharts from './libs';
import def from './default-theme.json';

ECharts.registerTheme('default', def);

export default {
  ECharts,
  name: 'Chart',
  provide: {
    CHART () {
      return this.CHART;
    }
  },
  data () {
    return {
      // 图表实例
      CHART: null,
      // 响应式计时器
      resizeTimer: null
    };
  },
  props: {
    // 容器
    container: Object,
    // 容器宽度
    width: {
      type: String,
      default: '100%'
    },
    // 容器高度
    height: {
      type: String,
      default: '100%'
    },
    // 所有的选项
    options: {
      type: Object,
      default: () => ({})
    }
  },
  mounted () {
    this.reloadCharts();
    window.addEventListener('resize', this.reloadCharts);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.reloadCharts);
  },
  computed: {
    chartStyle () {
      return {
        width: this.width,
        height: this.height
      };
    },
    mergeOptions () {
      return Object.assign({}, {}, this.options);
    },
    chartDom () {
      return this.container || this.$el
    }
  },
  methods: {
    // 初始化chart
    initChart () {
      if (this.CHART) {
        // 销毁实例
        this.CHART.dispose();
      }
      this.CHART = ECharts.init(this.chartDom, 'default');
    },
    // 配置图表
    setOption () {
      if (this.CHART) {
        this.CHART.setOption(this.mergeOptions);
      }
    },
    // 重新加载
    reloadCharts() {
      if (this.resizeTimer !== null) {
        clearTimeout(this.resizeTimer)
      }
      this.resizeTimer = setTimeout(() => {
        this.resizeTimer = null;
        this.initChart();
        this.setOption();
      }, 200)
    }
  },
  watch: {
    // 容器发生改变，重新初始化
    container: 'reloadCharts',
    // 配置发生改变，重新配置图表
    options: {
      handler () {
        this.setOption();
      },
      deep: true
    }
  }
};
</script>

<style lang="scss" scoped></style>
