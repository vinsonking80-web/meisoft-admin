import { axios } from '@/utils/request'


export function start (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/participant/start',
    data: parameter
  });
}

export function task (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/participant/task',
    data: parameter
  });
}