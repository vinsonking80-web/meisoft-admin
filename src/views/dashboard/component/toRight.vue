<template>
  <div class="transaction_statistics">
   <div class="to_tight1">
      <to-style test="交易统计" img_sj="t4"/>
      <div class="transaction_statistics_t">
        <div class="transaction_statistics_c">
          <div>100.00万</div>
          <p>交易总额</p>
        </div>
        <div class="transaction_statistics_c">
          <div>0.00元</div>
          <p>发票总额</p>
        </div>
        <div class="transaction_statistics_c">
          <div>4800.00元</div>
          <p>司机运费</p>
        </div>
      </div>      
    </div>
    <div class="to_tight1 right_b">
      <to-style test="实时订单" img_sj="t5"/>  
      <div>
        <div class="headertitle">
          <span>日期</span>
          <span>发货人</span>
          <span>名称</span>
          <span>数量</span>
          <span>运费</span>
        </div>
        <ul class="headertitle_ul">
          <li v-for="(item,index) in list" :key="index" :class="{cardHover:index%2===0}">
            <span class="data">{{item.data}}</span>
            <span class="span">{{item.consignor}}</span>
            <span class="span">{{item.name}}</span>
            <span class="span">{{item.num}}</span>
            <span class="span">{{item.freight}}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>

// import topHeader from './component/topHeader'
import toStyle from './toStyle'

export default {
  name: 'BigData',
  components: {
    toStyle
  },
  data() {
    return {
      list: [
        {
          name:'地砖',
          data:"2021-10-01",
          consignor: "张三",
          num: 100,
          freight: '200元'
        },
        {
          name:'地砖22',
          data:"2021-10-01",
          consignor: "张三22",
          num: 100,
          freight: '200元'
        },
        {
          name:'地砖33',
          data:"2021-10-01",
          consignor: "张三33",
          num: 100,
          freight: '200元'
        },
        {
          name:'地砖44',
          data:"2021-10-01",
          consignor: "张三44",
          num: 100,
          freight: '200元'
        }
      ]
    }
  },
  methods: {

  }
}
</script>
<style lang="less">
.transaction_statistics{
  .transaction_statistics_t{
    display: flex;
    margin-top: 100px;
    .transaction_statistics_c{
      flex: 1;
      div{
        color: #CDDDF7;
        font-size: 27px;
        text-align: center;
      }
      p{
        color: #53D2F7;
        font-size: 16px;
        text-align: center;
      }
    }
  }
}
.to_tight1{
  width: 100%;
  height: 255px;
  box-sizing: border-box;
  border: 1px solid #2C58A6;
  position: relative;
  box-shadow: 0 0 10px #2c58a6;
  margin-bottom: 40px;
}
.right_b{
  height: 553px;
  .headertitle{
    display: flex;
    line-height: 70px;
    color: #61d2f7;
    text-align: center;
    span{
      flex: 1;
    }
  }
  .headertitle_ul{
    list-style: none;
    padding: 0;
    line-height: 70px;
    color: #fff;
    text-align: center;
    .cardHover{
      background: rgb(7, 41, 81);
      box-shadow: rgb(44 88 166) 10px 0px 15px inset;
    }
    li{
      display: flex;
      padding-left: 10px;
      .span{
        flex:1;
        text-align: center;
      }
      .data{
        width: 80px;
        display: inline-block;
        text-align: center;
      }
    }
  }
}
</style>