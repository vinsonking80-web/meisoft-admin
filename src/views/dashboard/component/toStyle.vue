<template>
  <div>
   <!--左上-->
      <div class="t_line_box">
        <i class="t_l_line"></i>
        <i class="l_t_line"></i>
      </div>
       <!--右上-->
      <div class="t_line_box">
        <i class="t_r_line"></i>
        <i class="r_t_line"></i>
      </div>
       <!--左下-->
      <div class="t_line_box">
        <i class="l_b_line"></i>
        <i class="b_l_line"></i>
      </div>
       <!--右下-->
      <div class="t_line_box">
        <i class="r_b_line"></i>
        <i class="b_r_line"></i>
      </div>
      <div class="main_title">
          <span v-if="img_sj==='t5'"><img src="@/assets/images/t_5.png" alt=""></span> 
          <span v-if="img_sj==='t4'"><img src="@/assets/images/t_4.png" alt=""></span>    
          <span v-if="img_sj==='t3'"><img src="@/assets/images/t_3.png" alt=""></span> 
          <span v-if="img_sj==='t2'"><img src="@/assets/images/t_2.png" alt=""></span>    
          <span v-if="img_sj==='t1'"><img src="@/assets/images/t_1.png" alt=""></span>
          <span v-if="img_sj==='t6'"><img src="@/assets/images/t_6.png" alt=""></span>  
          <span v-if="img_sj==='t7'"><img src="@/assets/images/t_7.png" alt=""></span>     
          {{test}}
      </div>
  </div>
</template>

<script>

// import topHeader from './component/topHeader'


export default {
  name: 'BigData',
  components: {
    
  },
  props:["test","img_sj"],
  data() {
    return {
      loading: false
    }
  },
  created(){
     
      console.log("img_sj...", this.img_sj)
  },
  methods: {

  }
}
</script>
<style lang="less">
.t_line_box{
    position: absolute;
    width: 100%;
    height: 100%;
    i{
    background-color: #4788fb;
    box-shadow: 0px 0px 10px #4788fb;
    position: absolute;
    }
    .t_l_line{
    height: 5px;
    width: 26px;
    left: -3px;
    top: -3px;
    }
    .l_t_line {
    width: 5px;
    height: 24px;
    left: -3px;
    top: -3px;
    }
    .t_r_line {
    height: 5px;
    width: 26px;
    right: -3px;
    top: -3px;
    }
    .r_t_line {
    width: 5px;
    height: 24px;
    right: -3px;
    top: -3px;
    }
    .l_b_line {
    width: 5px;
    height: 24px;
    left: -3px;
    bottom: -3px;
    }
    .b_l_line {
    height: 5px;
    width: 26px;
    left: -3px;
    bottom: -3px;
    }
    .r_b_line {
    width: 5px;
    height: 24px;
    right: -3px;
    bottom: -3px;
    }
    .b_r_line {
    height: 5px;
    width: 26px;
    right: -3px;
    bottom: -3px;
    }
}
.main_title{
    width: 140px;
    height: 35px;
    line-height: 33px;
    background-color: #2C58A6;
    border-radius: 18px;
    position: absolute;
    top: -17px;
    left: 50%;
    margin-left: -60px;
    color: #cdddf7;
    font-size: 18px;
    font-weight: 600;
    box-sizing: border-box;
    text-align: center;
    span{
        img{
            margin-bottom: 4px;
        }
    }
}
</style>