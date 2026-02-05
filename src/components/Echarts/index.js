/**
 * User: Jing.Zou
 * Date: 2021/2/2
 * Time: 14:34
 * Desc: index.js
 */

// 柱状图组件
import BarChart from './BarChart';
// 饼图图表组件
import PieChart from './PieChart';

export default {
  install (Vue) {
    Vue.component('BarChart', BarChart);
    Vue.component('PieChart', PieChart);
  }
};
