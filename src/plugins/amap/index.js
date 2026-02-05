/**
 * User: Jing.Zou
 * Date: 2021/2/4
 * Time: 14:34
 * Desc:
 */

import Geolocation from './Geolocation';
import TrackPolyline from './TrackPolyline';

export default {
  install (Vue) {
    Vue.component('MapGeolocation', Geolocation);
    Vue.component('MapTrackPolyline', TrackPolyline);
  }
};