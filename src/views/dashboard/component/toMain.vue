<template>
  <div>
   <div class="to_main">
     <to-style test="业务分布" img_sj="t3"/>
     <Center-Cmp class="chart_map"/>
   </div>
   <div class="to_main main_b">
     <to-style test="里程分析" img_sj="t7"/>
     <eachrtUtils :propData="option2" id="can_view2" class="bar_canvas1"></eachrtUtils>
   </div>
  </div>
</template>

<script>

// import topHeader from './component/topHeader'
import toStyle from './toStyle'
import CenterCmp from './CenterCmp'
import eachrtUtils from './eachrtUtils'
export default {
  name: 'BigData',
  components: {
    toStyle,
    CenterCmp,
    eachrtUtils
  },
  data() {
    return {
      option2: {
          tooltip: {
              trigger: 'axis'
          },
          legend: {
            top: "10%",
            textStyle: { //图例文字的样式
              color: '#fff',
              
            },
            data: ['里程数(km)', '订单数', '运价指数(元/车)']
          },
          grid: {
              left: '10%',
              right: '10%',
              bottom: '10%',
              top: '20%',
              containLabel: true
          },
          toolbox: {
              feature: {
                  saveAsImage: {}
              }
          },
          xAxis: {
            type: 'category',
            boundaryGap: true,
            data: ['湖南', '湖北', '广东', '云南', '北京', '上海', '四川'],
            axisLabel: {
              textStyle: {
                color:"#fff"  //这里用参数代替了
              }
            },
            axisLine:{
                lineStyle:{
                    color:'#fff',
                    width:1,//这里是为了突出显示加上的
                }
            }, 
          },
          yAxis: {
            type: 'value',
            axisLine:{
                lineStyle:{
                    color:'#fff',
                    width:8,//这里是为了突出显示加上的
                }
            }, 
            axisLabel: {
              textStyle: {
                color:"#fff"  //这里用参数代替了
              }
            },
            splitLine: {
              show: false
            }
          },
          series: [
              {
                  name: '里程数(km)',
                  type: 'bar',
                  stack: '总量',
                  data: [120, 132, 101, 134, 90, 230, 210]
              },
              {
                  name: '订单数',
                  type: 'bar',
                  stack: '总量',
                  data: [220, 182, 191, 234, 290, 330, 310]
              },
              {
                  name: '运价指数(元/车)',
                  type: 'bar',
                  stack: '总量',
                  data: [110, 82, 91, 34, 29, 50, 70]
              }
          ]
        }
    }
  },
  methods: {

  }
}
</script>
<style lang="less">
.to_main{
  width: 100%;
  height: 550px;
  box-sizing: border-box;
  border: 1px solid #2C58A6;
  position: relative;
  box-shadow: 0 0 10px #2c58a6;
  margin-bottom: 40px;
  .chart_map{
    height: 550px;
  }
}
.main_b{
  height: 255px;
}
</style>