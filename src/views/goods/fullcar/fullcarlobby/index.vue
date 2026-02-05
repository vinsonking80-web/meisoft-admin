<template>
  <div>
    <a-card class="card" :bordered="false">
      <a-tabs default-active-key="1">
        <a-tab-pane key="1" tab="未竞标">
          <fullcarnobid-list/>
        </a-tab-pane>
        <a-tab-pane key="2" tab="竞标中">
          <fullcarbidding-list/>
        </a-tab-pane>
        <a-tab-pane  key="3" tab="已竞标">
          <fullcarwinbid-list/>
        </a-tab-pane>
        <a-tab-pane key="4" tab="已取消">
          <fullcarcancel-list/>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script>

import FullcarnobidList from "../fullcarnobid/FullcarnobidList";
import FullcarbiddingList from "../fullcarbidding/FullcarbiddingList";
import FullcarwinbidList from "../fullcarwinbid/FullcarwinbidList";
import FullcarcancelList from "../Fullcarcancel/FullcarcancelList";
export default {
  name: 'fullbidlobby',
  components: {
    FullcartenderList,
    FullcarcancelList,
    FullcarwinbidList,
    FullcarbiddingList,
    FullcarnobidList
  },
  data () {
    return {

    }
  },
  methods: {

  }
}
</script>
