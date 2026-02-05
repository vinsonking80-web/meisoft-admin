import { axios } from '@/utils/request'


export function indexSummary () {
  return axios({
    method: 'post',
    url: '/cockpit/indexSummary'
  })
}