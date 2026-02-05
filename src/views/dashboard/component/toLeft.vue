<template>
  <div class="to_left">
    <div class="to_left1">
      <to-style test="数据概括" img_sj="t2"/>
      <div class="shujuund">
        <div class="userdata">
          <p>用户<b class="border">|</b></p>
          <p class="userdata_c">
            <span class="num">234</span>
            <span class="test">总数</span>
          </p>
          <p class="userdata_c">
            <span class="num">32</span>
            <span class="test">货主</span>
          </p>
          <p class="userdata_c">
            <span class="num">187</span>
            <span class="test">司机</span>
          </p>
        </div>
        <div class="userdata">
          <p>订单<b class="border">|</b></p>
          <p class="userdata_c">
            <span class="num">401</span>
            <span class="test">总数</span>
          </p>
          <p class="userdata_c">
            <span class="num">321</span>
            <span class="test">运输中</span>
          </p>
          <p class="userdata_c">
            <span class="num">6</span>
            <span class="test">已签收</span>
          </p>
        </div>
        <div class="userdata">
          <p>车辆<b class="border">|</b></p>
          <p class="userdata_c">
            <span class="num">321</span>
            <span class="test">总数</span>
          </p>
          <p></p>
          <p></p>
        </div>
      </div>      
    </div>
    <div class="to_left1">
      <to-style test="数据概括" img_sj="t1"/>  
      <dv-charts class="lc2-chart" :option="option" />
    </div>
    <div class="to_left1">
      <to-style test="数据概括" img_sj="t6"/> 
      <eachrtUtils :propData="option2" id="can_view" class="bar_canvas1"></eachrtUtils>
    </div>
  </div>
</template>

<script>
  import toStyle from './toStyle'
  import eachrtUtils from './eachrtUtils'
  export default {
    components: {
      toStyle,
      eachrtUtils
    },
    data() {
      return {
        myChart: null,
        option: {
          series: [
            {
              type: 'pie',
              data: [
                { name: '收费系统', value: 93 },
                { name: '通信系统', value: 32 },
                { name: '监控系统', value: 65 },
                { name: '供配电系统', value: 44 },
                { name: '其他', value: 52 }
              ],
              radius: ['45%', '65%'],
              insideLabel: {
                show: false
              },
              outsideLabel: {
                labelLineEndLength: 10,
                formatter: '{percent}%\n{name}',
                style: {
                  fontSize: 14,
                  fill: '#fff'
                }
              }
            }
          ],
          color: ['#00baff', '#3de7c9', '#fff', '#ffc530', '#469f4b']
        },
        option2: {
          tooltip: {
              trigger: 'axis'
          },
          legend: {
            top: "10%",
            textStyle: { //图例文字的样式
              color: '#fff',
              
            },
            data: ['发货量(吨)', '单价(元/吨)']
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
            boundaryGap: false,
            data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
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
                  name: '发货量(吨)',
                  type: 'line',
                  stack: '总量',
                  data: [120, 132, 101, 134, 90, 230, 210]
              },
              {
                  name: '单价(元/吨)',
                  type: 'line',
                  stack: '总量',
                  data: [220, 182, 191, 234, 290, 330, 310]
              }
          ]
        }
      }
    }
  };
</script>
<style lang="less">
.to_left1{
  width: 100%;
  height: 255px;
  box-sizing: border-box;
  border: 1px solid #2C58A6;
  position: relative;
  box-shadow: 0 0 10px #2c58a6;
  margin-bottom: 40px;
}
.shujuund{
  padding: 40px 20px;
  .userdata{
    display: flex;
    margin-bottom: 0;
    height: 60px;
    .userdata_c{
      line-height: 0px;
    }
    p{
      flex: 1;
      color: #fff;
      
      span{
        display: block;
        height: 28px;
      }
      .num{
        color: #CDDDF7;
        font-size: 20px;
      }
      .test{
        color: #53d2f7;
      }
      .border{
        width: 1px;
        height: 20px;
        display: inline-block;
        padding: 0 20px;
        color: #61d2f7;
      }
    }
  }
}
</style>