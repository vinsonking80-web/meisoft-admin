import { axios } from '@/utils/request'


export function listQuestionPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/listQuestionPage',
    data: parameter
  })
}

export function deleteQuestionById (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/deleteQuestionById',
    data: parameter
  })
}

export function saveQuestion (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/saveQuestion',
    data: parameter
  })
}

export function submitQuestion (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/submitQuestion',
    data: parameter
  })
}

export function getQuestionById (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/getQuestionById',
    data: parameter
  })
}

export function listQuestionPlanPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/listQuestionPlanPage',
    data: parameter
  })
}

export function planQuestion (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/planQuestion',
    data: parameter
  })
}

export function listQuestionHandlePage (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/listQuestionHandlePage',
    data: parameter
  })
}

export function handleQuestion (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/handleQuestion',
    data: parameter
  })
}

export function listQuestionCheckPage (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/listQuestionCheckPage',
    data: parameter
  })
}

export function passQuestion (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/passQuestion',
    data: parameter
  })
}

export function backQuestion (parameter) {
  return axios({
    method: 'post',
    url: '/office/question/backQuestion',
    data: parameter
  })
}