<template>
  <div class="center-cmp">
    <!-- <div class="rc1-header">业务分布</div> -->
    <dv-flyline-chart-enhanced :config="config" style="width:100%;height:100%;"/>
  </div>
</template>

<script>

export default {
  name: 'CenterCmp',
  components: {
  },
  data () {
    return {
      config: {
        points: [
          {
            name: '广州',
            coordinate: [0.58, 0.82]
          },
          {
            name: '长沙',
            coordinate: [0.57, 0.73]
          },
          {
            name: '乌鲁木齐',
            coordinate: [0.27, 0.41]
          },
          {
            name: '南昌',
            coordinate: [0.61, 0.73]
          },
          {
            name: '昆明',
            coordinate: [0.44, 0.81]
          },
          {
            name: '北京',
            coordinate: [0.61, 0.47]
          },
          {
            name: '武汉',
            coordinate: [0.59, 0.69]
          },
          {
            name: '哈尔滨',
            coordinate: [0.73, 0.30]
          }
        ],
        lines: [
          {
            source: '广州',
            target: '长沙'
          },
          {
            source: '广州',
            target: '乌鲁木齐'
          },
          {
            source: '广州',
            target: '南昌'
          },
          {
            source: '广州',
            target: '昆明'
          },
          {
            source: '广州',
            target: '北京'
          },
          {
            source: '广州',
            target: '武汉'
          },
          {
            source: '广州',
            target: '哈尔滨'
          }
        ],
        text: {
          show: true,
        },
        bgImgSrc: './fullMap.png'
      }
    }
  }
}
</script>

<style lang="less">
.center-cmp {
  width: 100%;
  height: 100%;
  margin: 0px;
  padding: 0px;
  display: flex;
  flex-direction: column;

  .rc1-header {
    font-size: 24px;
    font-weight: bold;
    height: 20px;
    line-height: 10px;
    text-align: center;
  }
}
</style>
