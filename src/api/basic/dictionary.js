import { axios } from '@/utils/request'


export function listDictionaryPage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/dictionary/listDictionaryPage',
    data: parameter
  })
}

export function saveDictionary (parameter) {
  return axios({
    method: 'post',
    url: '/basic/dictionary/saveDictionary',
    data: parameter
  })
}

export function updateDictionary (parameter) {
  return axios({
    method: 'post',
    url: '/basic/dictionary/updateDictionary',
    data: parameter
  })
}

export function getDictionaryById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/dictionary/getDictionaryById',
    data: parameter
  })
}

export function deleteDictionaryById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/dictionary/deleteDictionaryById',
    data: parameter
  })
}

export function listDictionaryByCategory (parameter) {
  return axios({
    method: 'post',
    url: '/basic/dictionary/listDictionaryByCategory',
    data: parameter
  })
}

export function listMapDictionaryByCategorys (parameter) {
  return axios({
    method: 'post',
    url: '/basic/dictionary/listMapDictionaryByCategorys',
    data: parameter
  })
}