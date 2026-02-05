<template>
  <div class="Analysis">
    <div class="analysis_top">
      <div class="conten" @click="handleGoodsSource" style="cursor:pointer" >
          <div class="conten-b">
            <div class="left">
              <img src="@/assets/images/fby.png" alt="">
            </div>
            <div class="right">
              <div>待批文件(2)</div>
            </div>
          </div>
      </div>
      <div class="conten" @click="handleTransorder" style="cursor:pointer" >
        <div class="conten-b">
          <div class="left">
            <img src="@/assets/images/dingdan.png" alt="">
          </div>
          <div class="right">
            <div>打回文件(2)</div>
          </div>
        </div>
      </div>
      <div class="conten" @click="handleTransorder" style="cursor:pointer" >
          <div class="conten-b">
            <div class="left">
              <img src="@/assets/images/dingdan.png" alt="">
            </div>
            <div class="right">
              <div>问题安排(2)</div>
            </div>
          </div>
      </div>
      <div class="conten" @click="handleCredit" style="cursor:pointer" >
          <div class="conten-b">
            <div class="left">
              <img src="@/assets/images/kf.png" alt="">
            </div>
            <div class="right">
              <div>问题处理(2)</div>
            </div>
          </div>
      </div>
      <div class="conten" @click="handleBigData" style="cursor:pointer" >
          <div class="conten-b">
            <div class="left">
              <img src="@/assets/images/dsj.png" alt="">
            </div>
            <div class="right">
              <div>问题检查(2)</div>
            </div>
          </div>
      </div>
    </div>
    <div class="transport">
      <div class="title transport_l">
        <span class="title_c"></span>
        <span class="title_t" @click="technological(1)">新闻</span>
        <div class="transport_l_c">
          <img src="@/assets/images/yslc.png" alt="" style="width: 1400px;height: 245px;">
          <!-- <div class="boder_b">
            <span class="wid">
              <i class="l_t_line"></i>
              <i class="l_b_line"></i>
            </span>
            <a-button type="primary"  @click="technological(1)">发布货源</a-button>
            <a-button type="primary"  @click="technological(1)">货源审核</a-button>
            <span class="wid_r">
              <i class="r_t_line"></i>
              <i class="r_b_line"></i>
            </span>
          </div>
          <div class="transport_center">
            <a-button type="primary"  @click="technological(1)">Start</a-button>

            <a-button type="primary"  @click="technological(1)">订单管理</a-button>

            <a-button type="primary"  @click="technological(1)">是否找车</a-button>

            <a-button type="primary"  @click="technological(1)">发布货源</a-button>

            <a-button type="primary"  @click="technological(1)">货源大厅</a-button>

            <a-button type="primary"  @click="technological(1)">车辆派遣</a-button>

            <a-button type="primary"  @click="technological(1)">进场管理</a-button>

            <a-button type="primary"  @click="technological(1)">出场管理</a-button>

            <a-button type="primary"  @click="technological(1)">在途管理</a-button>

            <a-button type="primary"  @click="technological(1)">回单管理</a-button>

            <a-button type="primary"  @click="technological(1)">运费管理</a-button>

            <a-button type="primary"  @click="technological(1)">End</a-button>
          </div>

          <div>
            <span class="wid_b_l">
              <i class="b_l_line"></i>
              <i class="b_line"></i>
            </span>
            <span class="buttons" type="primary"  @click="technological(1)">预付</span>
            <span class="wid_b_r">
              <i class="r_t_line"></i>
              <i class="r_b_line"></i>
            </span>
          </div>           -->
        </div>
      </div>
      <!-- <div class="transport_r">
        <span class="title_c"></span>
        <span class="title_t">官网</span>
        <div class="transport_r_c">
          <img src="http://foshancaoyun.oss-cn-hangzhou.aliyuncs.com/2021-04-09/c9ba2f7d05254d6f89e557714b258569.jpg" alt="">
        </div>
      </div> -->

    </div>

    <div class="analysis_b">
      <div class="analysis_b_l">
        <p>
          <span class="title_c"></span>
          <span class="title_t">通知</span>
        </p>
        <a-card>
          <a-card-meta>
            <a slot="title" class="card-avatar"><img src="@/assets/images/cart.png" alt="">平台车辆总计</a>
            <template slot="description">
              <a-row>
                <a-col :span="12" class="summary">198485</a-col>
                <a-col :span="12" class="summary">297.7</a-col>
              </a-row>
              <a-row>
                <a-col :span="12">平台车辆</a-col>
                <a-col :span="12">平台运力(吨)</a-col>
              </a-row>
            </template>
          </a-card-meta>
        </a-card>
      </div>
      <div class="analysis_b_r">
        <p>
          <span class="title_c"></span>
          <span class="title_t">平台订单</span>
        </p>
        <div class="analysis_b_r_t">
          <a-card :hoverable="true">
            <a-card-meta>
              <a slot="title" class="card-avatar"> <img src="@/assets/images/zs.png" alt="">货源单总数： </a>
              <template slot="description">
                <a-row>
                  <a-col :span="6" class="summary border"></a-col>
                  <a-col :span="6" class="summary border"></a-col>
                  <a-col :span="6" class="summary border"></a-col>
                  <a-col :span="6" class="summary"></a-col>
                </a-row>
                <a-row>
                  <a-col :span="6">未接单</a-col>
                  <a-col :span="6">已接单</a-col>
                  <a-col :span="6">已结算</a-col>
                  <a-col :span="6">已撤销</a-col>
                </a-row>
              </template>
            </a-card-meta>
          </a-card>
          <a-card :hoverable="true">
            <a-card-meta>
              <a slot="title" class="card-avatar"><img src="@/assets/images/yunshu.png" alt="">运输单总数：</a>
              <template slot="description">
                <a-row>
                  <a-col :span="8" class="summary border"></a-col>
                  <a-col :span="8" class="summary border"></a-col>
                  <a-col :span="8" class="summary"></a-col>
                </a-row>
                <a-row>
                  <a-col :span="8">待运输</a-col>
                  <a-col :span="8">运输中</a-col>
                  <a-col :span="8">已卸货</a-col>
                </a-row>
              </template>
            </a-card-meta>
          </a-card>
          <a-card :hoverable="true">
            <a-card-meta>
              <a slot="title" class="card-avatar"><img src="@/assets/images/grzx.png" alt="">货源单类型</a>
              <template slot="description">
                <a-row>
                  <a-col :span="12" class="summary border"></a-col>
                  <a-col :span="12" class="summary"></a-col>
                </a-row>
                <a-row>
                  <a-col :span="12">正常单</a-col>
                  <a-col :span="12">内容报价单</a-col>
                </a-row>
              </template>
            </a-card-meta>
          </a-card>
        </div>
      </div>
    </div>
    <div class="analysis_f">
      <p>
        <span class="title_c"></span>
        <span class="title_t">制度</span>
      </p>
    </div>
    <a-row :gutter="24">
      <a-col :sm="24" :md="12" :xl="6" :style="{ marginBottom: '24px' }">
        <a-card :hoverable="true">
          <a-card-meta>
            <a slot="title" class="card-avatar"><img src="@/assets/images/chongzhi.png" alt="">充值金额(元)</a>
            <div class="meta-content" slot="description"></div>
          </a-card-meta>
        </a-card>
      </a-col>
      <a-col :sm="24" :md="12" :xl="6" :style="{ marginBottom: '24px' }">
        <a-card :hoverable="true">
          <a-card-meta>
            <a slot="title" class="card-avatar"><img src="@/assets/images/jiaoyi.png" alt="">交易总额(元)</a>
            <div class="meta-content" slot="description"></div>
          </a-card-meta>
        </a-card>
      </a-col>
      <a-col :sm="24" :md="12" :xl="6" :style="{ marginBottom: '24px' }">
        <a-card :hoverable="true">
          <a-card-meta>
            <a slot="title" class="card-avatar"><img src="@/assets/images/yunshu.png" alt="">运费总额(元)</a>
            <div class="meta-content" slot="description"></div>
          </a-card-meta>
        </a-card>
      </a-col>
      <a-col :sm="24" :md="12" :xl="6" :style="{ marginBottom: '24px' }">
        <a-card :hoverable="true">
          <a-card-meta>
            <a slot="title" class="card-avatar"><img src="@/assets/images/kaipiao.png" alt="">开票总额(元)</a>
            <div class="meta-content" slot="description"></div>
          </a-card-meta>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script>
import { ChartCard } from '@/components'
import { indexSummary } from '@/api/cockpit/index'

export default {
  name: 'Analysis',
  components: {
    ChartCard
  },
  data() {
    return {
      loading: false,
      summary: {}
    }
  },
  mounted () {
    this.getIndexSummary()
  },
  methods: {
    technological(type){
      window.open('#/bigdata')
    },
    handleGoodsSource () {
      this.$router.push({ path: '/goodssource/goodsresourceadd' })
    },
    handleTransorder () {
      this.$router.push({ path: '/transorder/shiporderlist' })
    },
    handleCredit () {
      this.$router.push({ path: '/credit/drivercreditlist' })
    },
    handleBigData () {
      window.open('#/bigdata')
      //this.$router.push({ path: '/bigdata' })
    },
    getIndexSummary () {
      indexSummary().then(res =>{
          this.summary = res.data
      }).catch(err => {
        console.log('indexSummary catch ', err)
      })
    }
  }
}
</script>

<style lang="less" scoped>
  /deep/ .meta-content {
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-all;
    white-space: nowrap;
    color: #000;
    margin-top: 4px;
    margin-bottom: 0;
    font-size: 20px;
    line-height: 38px;
    height: 38px;
  }
  .Analysis {
    .analysis_top {
      display: flex;
      .conten{

        flex: 1;
        padding:0 10px;
        .conten-b{
          background: #fff;
          height: 109px;
          padding: 30px 30px 0 30px;
          -moz-box-shadow: 10px 10px 5px #ddd;
          box-shadow:10px 10px 5px #ddd;
          .left{
            float: left;
            img{
              width: 44px;
              height: 44px;
            }
          }
          .right{
            float: right;
            p{
              color: #666;
            }
            div{
              color: #333;
              font-weight: 600;
              font-size: 18px;
            }
          }
        }
      }
    }
    .transport{
      display: flex;
      padding-left: 10px;
      margin-top: 20px;
      .transport_l{
        flex: 1;
        padding-right: 20px;
      }
      .transport_l_c{
        background: #fff;
        height: 263px;
        margin-top: 20px;
        padding: 15px 10px;
        // padding: 0px 40px;
        position: relative;
        .youxia{
          position: relative;
          .youxia_t{
            img{
              position: absolute;
              left: 0px;
              top: 35px;
              width: 89px;
              height: 70px;
              display: inline-block;
            }

            // background: url('data:image/png;base64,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') no-repeat;
          }
        }
        .xiazuo{
          position: relative;
          img{
            position: absolute;
            width: 89px;
            height: 72px;
            left: 0;
            top: -58px
          }
        }
        .boder_b{

          margin-bottom: 10px;
          .wid_r{
            width:180px;
            height: 42px;
            display: inline-block;
            position: relative;
          i{
            background-color: #4788fb;
            display: inline-block;
            position: absolute;
          }
          .r_b_line{
            height: 84%;
            width: 5px;
            left: 145px;
            top: 32px;

          }
          .r_t_line{
              height: 5px;
              width: 150px;
              left: -5px;
              top: 32px;
          }

          }
          .wid{
          position: relative;
          width: 90px;
          height: 42px;
          display: inline-block;
          i{
            background-color: #4788fb;
            display: inline-block;
            position: absolute;
          }
          .l_b_line{
            height: 89%;
            width: 5px;
            left: 39px;
            top: 32px;
          }
          .l_t_line{
            height: 5px;
            width: 45px;
            left: 45px;
            top: 32px;
          }
        }
        }

        .wids{
          float: left;
          width: 100px;
          height: 42px;
          margin-right: 50px;
        }
        button{
          width: 90px;
          height: 42px;
          margin-right: 5px;
          background: #43cfb3;
          border-radius: 20px;
          border:none;
        }
        .bot_w{
          position: relative;
        }
        .bot{
          position: absolute;
          left: 50px;
          width: 5px;
          height: 45px;
          display: inline-block;
          background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAABHCAYAAAAkyDaBAAADtElEQVQ4T12SfWhVZRzHv99z55wTWues2QspGY2ERkKWkL2QkdRy270oNioykoykRlbXe26NxOyFndPERVKSlCQ0KrN2zhppSUIjIUvIXsgyTBIcrd1zN3Jq2+75xTnnOXDPuX89PB9+v8/3+5zLrOlNA6hB4scZdpjeWQJzq+8FmGS24JVAGIkBgcesWToD8PLkKowwa5ZPArIwBU4Fjl8JLEqB4wH4gcDilPxY4PgW4NJU3CNBqq9B3JZKNcwOs/wFISuSE3KQHUVvkIK2lHwoiPsxIKtTjn3Mmt77AB5ITfQzZ5bfEci6pFx2Bz3eJLAh0UOwM0i1nZCNyYLsC3r0gDBTPayg+YsAN6d6bGW7Ofa8Bu2VauAD3YHjGUK2JeWSD3o8AWBHEvhdzBZLj0K4K/lf0NYzVyg/JJQ91YDCtWw3S/dp4IdJuXSyPT+W1TLaQBIwx6w5cTdQ2Z+Q+9LKXLF8h4gcSjjI5WzLl27OZHi4GlS0mmVs3zR+g6b5RxMOX1sSpLpOA39OpWphx9Oj17C25kRCzplmriqUrqyQpxPNp2UBW5/7t6nWnx6tBlParHls7SpdVFvPiQSokwa2dp2YXVvfeCEBzul1DC6ypifVwLEMhqDD9M4TqAvOAlxwLWNOPDEOoEFNTTiWcXEECqW/Qc6LAEcdS79UAe8vEPPDe8FpxzYWKEf5d0Ka1ao/HMtojid+AtESDcgvrtXYEsu/B7BEOY46ln5jDL4BsEytOuxYxi3xqq9ALFfgkGMZd0byQulzkveoVPsd22hVq8qfApJTzR3XMnLxqg9AdIZA5CPXbuyM5e8BWKtS7XEs/eEYvA1gvZLvcizjMSX33iDxZLQKO1zb6IpT9ZJ8NgLc5tp6PlpVHH8Z4nerVa86ltEdglyh/IJQtoaPLtw8YOsvxV+wQMBSPUzXMmwFSk8R7IsAN7qW/nqc6nESb6lUG1zb2Bl/2kdAvhu9laxz7MbdIWgvevdrgn6V6kHHMvrVqvIqUvapHqtdW/8kTrWSwGcqVZtrGUORIz92FzLal+Gqir/C6b3kYAjaTO/WDDAcnGd83D70mjGs5BM3aVI5EgCfmaWDPQ3fRY68dz0zOBY6Kljs9ho/qlT/XEtmjkepKotcu+m36BGLI1eJzP4zfERy4UCPfioE9246e9ksbWokOF/4r3LFgb6mkRCsLI7rNeJ7IZiabDywfb4Xpdpypl47XzcZppqjzx3cwnMhWLNGMlNXl2eCc+1JvWbvXlb+B/6gmYByrJn2AAAAAElFTkSuQmCC') no-repeat;

        }
      }
      .transport_r{
        width: 23.5%;
        margin-right: 10px;
        .transport_r_c{
          margin-top: 20px;
          img{
            width: 100%;
            height: 263px;
          }

        }
      }
    }
    .analysis_b{
      margin-top: 20px;
      display: flex;
       .ant-card-meta{
        text-align: center;
      }
      .analysis_b_l{
        width: 23.7%;
        .ant-card-bordered{
          background: linear-gradient(-20deg,#8043f6,#3db1f3);
          a{
            color: #fff;
            font-size: 15px;
          }
          .ant-col-12{
            color: #fff;
          }
        }
        .ant-row{
          margin-bottom: 20px;
        }
        .summary{
          font-size: 30px;
        }
      }
      .analysis_b_r{
        flex: 1;
        margin-left: 20px;
        .analysis_b_r_t{
          display: flex;
          .ant-card-bordered{
            flex: 1;

          }
        }
        .ant-row{
          margin-bottom: 20px;
        }
        .summary{
          font-size: 24px;
          color: #003;
          padding: 5px;
          text-align: center;
        }
        .border{
          border-right: 1px solid #ddd;
        }
      }
      .ant-card-bordered{
        height: 180px;
      }
      .ant-col-12{
        text-align: center;
      }
      .ant-col-6{
        text-align: center;
      }
      .ant-col-8{
        text-align: center;
      }
    }
    .analysis_f{
      margin-top:20px;
    }
    .card-avatar{
      img{
        width: 20px;
        height: 20px;
        margin-bottom: 5px;
        margin-right: 5px;
      }
    }
    .rig{
      background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEcAAAAGCAYAAACRtIPWAAABQUlEQVQ4T+2UMU7FMBBEZ+yQ8UcIBA2H4BK0VFT0XICa41LSISEaFP7fQWvnC9FQp8DNbux1MsroDbGxdfdkAW/C2SwcFsl7eZoU+9o8HTS5yA7ZRXCosDQX9t7IaqFQDDfTDaZAzqTVe+T7vTv25rpnioRgNGcFxIcH18/LV8XVqVROWsSiiL0QVZ6GiHqI5ppiKNuqddT1AzuC81EgMM5INMMtn7tglpm95j4a0YUMsaQMi2Dbkle8f37zlgRtScv/z/nDjYHVDRSf7x2rr+WjwZOSb7iqrmwHS0sESud7YJC4kGyJRZ75yDShxCbx6ewmPivHHbNfuK13c27Mb2ZxM0pWIbePL226vlA5LDor53N46UbRscv8yzBGrxYqu3nBGMGbufUrYNn6XIbxMKUbyJ+gTgPHvdVAAzv20C7zNxNCqjEBzgpNAAAAAElFTkSuQmCC');
      width: 50px;
      height: 5px;
      display: inline-block;
    }
     .buttons{
          width: 100px;
          height: 42px;
          line-height: 42px;
          text-align: center;
          color: #fff;
          background: #43cfb3;
          border-radius: 20px;
          border:none;
          display: inline-block;
        }
    .ant-card{
      text-align: center;
    }
    .title_t{
      font-size: 16px;
      font-weight: bold;
    }
    .title_c{
      height: 15px;
      width: 4px;
      background-color: #ff7f21;
      display: inline-block;
      margin-right: 14px;
    }
  }
</style>
