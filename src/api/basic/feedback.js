import { axios } from '@/utils/request'


export function listFeedbackPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/feedback/listFeedbackPage',
    data: parameter
  })
}

export function saveFeedback (parameter) {
  return axios({
    method: 'post',
    url: '/basic/feedback/saveFeedback',
    data: parameter
  })
}

export function updateFeedback (parameter) {
  return axios({
    method: 'post',
    url: '/basic/feedback/updateFeedback',
    data: parameter
  })
}

export function getFeedbackById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/feedback/getFeedbackById',
    data: parameter
  })
}

export function deleteFeedbackById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/feedback/deleteFeedbackById',
    data: parameter
  })
}

export function listFeedbackAll () {
  return axios({
    method: 'post',
    url: '/basic/feedback/listAll'
  })
}