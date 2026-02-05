<template>
  <div>
    <a-card class="card" :bordered="false">
      <div class="table-page-search-wrapper">
        <a-form layout="inline">
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="标的编号">
                <a-input v-model="record.zhaobiaoId" :disabled="true" style="color: #000c17"/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
            <a-form-item label="承运开始时间">
              <a-input v-model="record.fromDate" :disabled="true" style="color: #000c17"/>
            </a-form-item>
           </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="承运结束时间">
                <a-input v-model="record.toDate" :disabled="true" style="color: #000c17"/>
              </a-form-item>
            </a-col>
          </a-row>
          <a-row :gutter="48">
            <a-col :md="8" :sm="24">
              <a-form-item label="承运天数">
                <a-input v-model="record.runTime" :disabled="true" style="color: #fa541c"/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="已运天数">
                <a-input v-model="record.yesTime" :disabled="true" style="color: #fa541c"/>
              </a-form-item>
            </a-col>
            <a-col :md="8" :sm="24">
              <a-form-item label="竞价结束时间">
                <a-input v-model="record.stopDate" :disabled="true" style="color: #fa541c"/>
              </a-form-item>
            </a-col>
            <a-col :md="8 || 24" :sm="24">
              <span class="table-page-search-submitButtons" :style="{ float: 'left', overflow: 'hidden' } || {} ">
                <a-button type="primary" @click="loadEditInfo" style="margin-right: 8px">查询</a-button>
                <a-button  @click="handleGoBack" style="margin-right: 8px">返回</a-button>

              </span>
            </a-col>
          </a-row>
        </a-form>
      </div>

      <div style="display: flex;flex-flow: column;border: #8d8d8d solid 1px;border-radius: 8px;padding-bottom: 10px" v-if="biaosupplier!=null">
        <div style="display: flex;flex-flow: row;margin-top: 5px">
          <div style="display: flex;flex-flow: row;width: 10%;justify-content: center;align-items: center;border-right: #8d8d8d solid 1px">
            <span>序号</span>
          </div>
          <div style="width: 70%;border-right: #8d8d8d solid 1px">
            <div  style="display: flex;flex-flow: row;justify-content: center;align-items: center;margin-right: 5px">
              <span style="color: #000c17;margin-right: 5px" v-for="(item,index) in biaocity" :key="index">{{item.toCityname}}</span>
            </div>

          </div>
          <div style="width: 20%;display: flex;flex-flow: row;justify-content: space-between">
            <div style="display: flex;flex-flow: row;width: 50%;justify-content: center;align-items: center;">
              <span>总运费</span>
            </div>
            <!--<div style="display: flex;flex-flow: row;flex-grow: 1;justify-content: center;align-items: center;">
              <span>操作</span>
            </div>-->

          </div>
        </div>
        <div style="display: flex;flex-flow: column;" v-for="(item,index) in biaosupplier" :key="index">
          <div style="display: flex;flex-flow: row;">
            <div style="display: flex;flex-flow: row;width: 10%;padding-top: 5px;padding-bottom: 5px;justify-content: center;align-items: center;border-right: #8d8d8d solid 1px">
              <span>{{index+1}}</span>
            </div>
            <div style="width: 70%;;border-right: #8d8d8d solid 1px;padding-top: 5px;padding-bottom: 5px;">
              <div  style="display: flex;flex-flow: row;justify-content: center;align-items: center;margin-right: 5px">
                <span style="color: #fa541c;margin-right: 5px" v-for="(item2,index) in item.biaoPrice" :key="index">￥{{item2.price}}</span>

              </div>

            </div>
            <div style="width: 20%;display: flex;flex-flow: row;justify-content: space-between">
              <div style="display: flex;flex-flow: row;width: 50%;justify-content: center;align-items: center;padding-top: 5px;padding-bottom: 5px;">
                <span style="color: #fa541c">￥{{item.totalAmt}}</span>
              </div>
              <!--<div style="display: flex;flex-flow: row;width: 50%;justify-content: center;align-items: center;padding-top: 5px;padding-bottom: 5px;">
                <a-button :size="small" @click="submitSuccess(item.supplierId)" style="margin-right: 8px;color: #2eabff">通过</a-button>
              </div>-->

            </div>
          </div>
        </div>
      </div>
    </a-card>
    <a-card class="card" :bordered="false" style="margin-top: 10px">
      <a-table
        ref="table"
        size="middle"
        :scroll="{x:true}"
        bordered
        rowKey="goodsSourceId"
        :columns="columns"
        :dataSource="datasourse"
        :pagination="ipagination"
        :loading="loading"
        class="j-table-force-nowrap"
        :row-selection="{selectedRowKeys: selectedRowKeys, onChange: onSelectChange}"
      >
        <span slot="serial" slot-scope="text, record, index">
          {{ index + 1 }}
        </span>

        <span slot="action" slot-scope="text, record">
         <!-- <template>
            <a-divider type="vertical" />
            <a @click="handleEdit(record)">详情</a>
          </template>-->
           <template>
             <a @click="handleEdit(record,0)">装货地</a>
            <a-divider type="vertical" />
              <a @click="handleEdit(record,1)">卸货地</a>
              <a-divider type="vertical" />
              <a @click="assignDetail(record)">派遣详情</a>
             <!-- <a-divider type="vertical" />
             <a @click="assignCar(record)" v-if="record.assignStatus==null||record.assignStatus=='0'">派遣车辆</a>-->

          </template>
        </span>

      </a-table>
      <a-modal :title="title" :visible="visible" @cancel="visible=false" :width="width">
        <template slot="footer">
          <a-button @click="visible=false">
            关闭
          </a-button>

        </template>
        <a-table
          ref="table"
          size="middle"
          :scroll="{x:true}"
          bordered
          :rowKey="type==0?'fromId':'toId'"
          :columns="type==0?columns2:columns3"
          :dataSource="type==0?fromCitys:toCitys"
          :pagination="ipagination"
          :loading="loading"
          class="j-table-force-nowrap"
          @change="handleTableChange"
        >
        </a-table>
      </a-modal>
      <a-modal title="派遣明细" :visible="visible3" @cancel="visible3=false" :width="width">
        <template slot="footer">
          <a-button @click="visible3=false">
            关闭
          </a-button>
        </template>
        <a-table
          ref="table"
          size="middle"
          :scroll="{x:true}"
          bordered
          rowKey="carpId"
          :columns="columns4"
          :dataSource="shipZhaobiaoCarp"
          :pagination="ipagination"
          :loading="loading"
          class="j-table-force-nowrap"
          @change="handleTableChange"
        >
        </a-table>
      </a-modal>
    </a-card>
  </div>
</template>

<script>

  import { mixin, mixinDevice } from '@/utils/mixin'
  import { getShipZhaobiaoById,successZhaobiao} from '@/api/source/zhaobiao'

  export default {
    name: 'FullcarwinbidEdit',
    mixins: [mixin, mixinDevice],
    components: {

    },
    computed: {
    },
    data () {
      return {
        labelCol: {
          xs: { span: 24 },
          sm: { span: 5 }
        },
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 12 }
        },
        buttonCol: {
          wrapperCol: {
            xs: { span: 24 },
            sm: { span: 12, offset: 5 }
          }
        },
        /* table选中keys*/
        selectedRowKeys: [],
        /* table选中records*/
        selectionRows: [],
        options: {
          alert: {
            show: true, clear: () => {
              this.selectedRowKeys = []
            }
          },
          rowSelection: {
            type: this.type,
            selectedRowKeys: this.selectedRowKeys,
            onChange: this.onSelectChange
          }
        },
        biaocity:[],
        biaosupplier:[],
        biaoprice:[],
        zhaobiaoId:'',
        width:'50%',
        fromCitys:[],
        visible3:false,
        title:'装货地',
        toCitys:[],
        shipZhaobiaoCarp:[],
        type:0,
        columns: [
          {
            title: '序号',
            width: 70,
            align: 'center',
            fixed: 'left',
            scopedSlots: { customRender: 'serial' }
          },
          {
            title: '货源编号',
            width: 200,
            align: 'center',
            fixed: 'left',
            dataIndex: 'goodsSourceId'
          },

          {
            title: '客户名称',
            width: 200,
            align: 'center',
            tooltip: true,
            dataIndex: 'custName'
          },
          {
            title: '起发省',
            width: 100,
            align: 'center',
            dataIndex: 'fromProvinceName'
          },
          {
            title: '起发市',
            width: 100,
            align: 'center',
            dataIndex: 'fromCityName'
          },
          {
            title: '起发区',
            width: 100,
            align: 'center',
            dataIndex: 'fromAreaName'
          },
          {
            title: '目的省',
            width: 100,
            align: 'center',
            dataIndex: 'toProvinceName'
          },
          {
            title: '目的市',
            width: 100,
            align: 'center',
            dataIndex: 'toCityName'
          },
          {
            title: '目的区',
            width: 100,
            align: 'center',
            dataIndex: 'toAreaName'
          },
          {
            title: '货物名称',
            width: 150,
            tooltip: true,
            align: 'center',
            dataIndex: 'goodsName'
          },
          {
            title: '要求装车时间',
            width: 150,
            tooltip: true,
            align: 'center',
            dataIndex: 'loadDate'
          },
          {
            title: '货物包装',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'packageName'
          },
          {
            title: '需求车型',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'typeName'
          },
          {
            title: '需求车长',
            width: 200,
            tooltip: true,
            align: 'center',
            dataIndex: 'lengthName'
          },
          {
            title: '装货方式',
            width: 150,
            align: 'center',
            tooltip: true,
            dataIndex: 'loadStyleName'
          },
          {
            title: '结算方式',
            width: 150,
            tooltip: true,
            align: 'center',
            dataIndex: 'payStyleName'
          },
          {
            title: '重量(吨)',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'weight'
          },
          {
            title: '体积(方)',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'volume'
          },
          {
            title: '数量',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'qty'
          },
          {
            title: '代收货款',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'helpAmt'
          },
          {
            title: '最近报价时间',
            width: 170,
            align: 'center',
            dataIndex: 'priceTime'
          },
          {
            title: '备注',
            width: 170,
            align: 'center',
            dataIndex: 'descr'
          },
          {
            title: '创建时间',
            width: 170,
            align: 'center',
            dataIndex: 'createTime'
          },

          {
            title: '报价人数',
            width: 100,
            fixed: 'right',
            align: 'center',
            dataIndex: 'priceCount',
            customRender: (text) => {
              return <a-tag color="red">{text}</a-tag>
            }
          },
          {
            title: '操作',
            dataIndex: 'action',
            width: 100,
            align: 'center',
            fixed: 'right',
            scopedSlots: { customRender: 'action' }
          }
        ],
        columns2: [
          {
            title: '#',
            dataIndex: '',
            key: 'rowIndex',
            width: 60,
            align: 'center',
            customRender: function(t, r, index) {
              return parseInt(index) + 1
            }
          },
          {
            title: '货源编号',
            width: 200,
            tooltip: true,
            align: 'center',
            dataIndex: 'goodsSourceId'
          },
          {
            title: '省',
            width: 100,
            align: 'center',
            dataIndex: 'fromProvinceName'
          },
          {
            title: '市',
            width: 100,
            align: 'center',
            dataIndex: 'fromCityName'
          },
          {
            title: '区',
            width: 100,
            align: 'center',
            dataIndex: 'fromAreaName'
          },
          {
            title: '地址',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'fromAddress'
          },
        ],
        columns3: [
          {
            title: '#',
            dataIndex: '',
            key: 'rowIndex',
            width: 60,
            align: 'center',
            customRender: function(t, r, index) {
              return parseInt(index) + 1
            }
          },
          {
            title: '货源编号',
            width: 200,
            tooltip: true,
            align: 'center',
            dataIndex: 'goodsSourceId'
          },
          {
            title: '省',
            width: 100,
            align: 'center',
            dataIndex: 'toProvinceName'
          },
          {
            title: '市',
            width: 100,
            align: 'center',
            dataIndex: 'toCityName'
          },
          {
            title: '区',
            width: 100,
            align: 'center',
            dataIndex: 'toAreaName'
          },
          {
            title: '地址',
            width: 100,
            tooltip: true,
            align: 'center',
            dataIndex: 'toAddress'
          },
        ],
        columns4: [
          {
            title: '#',
            dataIndex: '',
            key: 'rowIndex',
            width: 60,
            align: 'center',
            customRender: function(t, r, index) {
              return parseInt(index) + 1
            }
          },
          {
            title: '车牌号',
            width: 100,
            align: 'center',
            dataIndex: 'carNo'
          },
          {
            title: '进场时间',
            width: 170,
            align: 'center',
            dataIndex: 'enterDate'
          },
          {
            title: '派遣时间',
            width: 170,
            tooltip: true,
            align: 'center',
            dataIndex: 'createTime'
          },
        ],
        visible:false,
        record:{},
        datasourse:[],
        /* 分页参数 */
        ipagination:{
          current: 1,
          pageSize: 10,
          pageSizeOptions: ['10', '20', '30'],
          showTotal: (total, range) => {
            return range[0] + "-" + range[1] + " 共" + total + "条"
          },
          showQuickJumper: true,
          showSizeChanger: true,
          total: 0
        },
        loading: false,
        goodsSourceMethod: {},
        goodsSourceId: '',
      }
    },
    mounted () {
      this.loadEditInfo()
    },
    methods: {
      handleTableChange(pagination, filters, sorter) {
        //分页、排序、筛选变化时触发
        this.ipagination = pagination;

      },
      assignDetail(record){
        this.visible3=true
        this.shipZhaobiaoCarp=record.shipZhaobiaoCarp

      },
      handleGoBack () {
        this.$router.back()
      },
      submitSuccess(supplierId){
        let _this=this

        this.loading=true
        successZhaobiao({zhaobiaoId:_this.zhaobiaoId,supplierId:supplierId}).then(res => {

          if(res.code==0){
            _this.$message.success("通过")
            _this.handleGoBack()
          }
          this.loading=false

        }).catch(err => {
          console.log('successZhaobiao catch ', err)
        })

      },
     // handleEdit(record){

        //this.$router.push({ path: '/lobby/biaowinbid/BiaowinbidD?goodsSourceId=' + record.goodsSourceId+"&shipZhaobiaoPrices="+encodeURIComponent(JSON.stringify(record.shipZhaobiaoPrices))})
     // },
      handleEdit(record,type){
        this.type=type
        if(type==0){
          this.fromCitys=record.fromCitys
        }else{
          this.toCitys=record.toCitys
        }
        this.visible=true
      },
      onSelectChange(selectedRowKeys, selectionRows) {
        this.selectedRowKeys = selectedRowKeys
        this.selectionRows = selectionRows

      },
      loadEditInfo () {

        let _this=this
        _this.zhaobiaoId=this.$route.query.zhaobiaoId
        this.loading=true
        getShipZhaobiaoById(this.$route.query.zhaobiaoId).then(res => {

          if(res.code==0){
            if(res.data!=null){
              _this.record=res.data
              if(res.data.shipGoodsSource!=null&&res.data.shipGoodsSource.length>0){
                _this.datasourse=res.data.shipGoodsSource



              }
              _this.biaosupplier=res.data.biaosupplier;
              _this.biaoPrice=res.data.biaoprice;
              _this.biaocity=res.data.biaocity

              if(_this.biaosupplier!=null&&_this.biaosupplier.length>0&&_this.biaoPrice!=null&&_this.biaoPrice.length>0){
                for(var i=0;i<_this.biaosupplier.length;i++){
                  let biaoPrice2=[];
                  for(var j=0;j<_this.biaoPrice.length;j++){
                    if(_this.biaosupplier[i].supplierId==_this.biaoPrice[j].supplierId){
                      biaoPrice2.push(_this.biaoPrice[j]);
                    }
                  }
                  _this.biaosupplier[i].biaoPrice=biaoPrice2;



                }

                //console.log(_this.biaosupplier)
              }



            }


          }
          this.loading=false

        }).catch(err => {
          console.log('getShipZhaobiaoById catch ', err)
        })
      },



    }
  }
</script>
