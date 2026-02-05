import { axios } from '@/utils/request'


export function listKnowledgetypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/knowledgetype/listKnowledgetypePage',
    data: parameter
  })
}

export function saveKnowledgetype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/knowledgetype/saveKnowledgetype',
    data: parameter
  })
}

export function updateKnowledgetype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/knowledgetype/updateKnowledgetype',
    data: parameter
  })
}

export function getKnowledgetypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/knowledgetype/getKnowledgetypeById',
    data: parameter
  })
}

export function deleteKnowledgetypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/knowledgetype/deleteKnowledgetypeById',
    data: parameter
  })
}

export function listKnowledgetypeAll () {
  return axios({
    method: 'post',
    url: '/basic/knowledgetype/listAll'
  })
}