'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/2/13
 * Time: 12:17
 * Desc:
 */

import { listAreaByParentId } from '@/api/basic/area'

export default {
  data() {
    return {
      provinceData: [],
      cityData: [],
      districtData: []
    }
  },
  created () {
    this.getProvinceData();
  },
  methods: {
    formatOpts(data) {
      return data.map(({areaId, areaName}) => {
        return {name: areaName, value: areaId}
      })
    },
    getProvinceData() {
      listAreaByParentId().then(res => {
        this.provinceData = this.formatOpts(res.data);
      })
    },
    getCityData(value) {
      if (value) {
        listAreaByParentId(value).then(res => {
          this.cityData = this.formatOpts(res.data);
        })
      }
    },
    getDistrictData(value) {
      if (value) {
        listAreaByParentId(value).then(res => {
          this.districtData = this.formatOpts(res.data);
        })
      }
    },
    changeProvince(value, fields) {
      this.cityData = [];
      this.districtData = [];
      this.getCityData(value);
      this.form && this.form.resetFields(fields);
    },
    changeCity(value, fields) {
      this.districtData = [];
      this.getDistrictData(value);
      this.form && this.form.resetFields(fields);
    }
  }
}