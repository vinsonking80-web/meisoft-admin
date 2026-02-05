import { axios } from '@/utils/request'


export function listNotepadtypePage (parameter) {
  return axios({
    method: 'post',
    url: '/basic/notepadtype/listNotepadtypePage',
    data: parameter
  })
}

export function saveNotepadtype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/notepadtype/saveNotepadtype',
    data: parameter
  })
}

export function updateNotepadtype (parameter) {
  return axios({
    method: 'post',
    url: '/basic/notepadtype/updateNotepadtype',
    data: parameter
  })
}

export function getNotepadtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/notepadtype/getNotepadtypeById',
    data: parameter
  })
}

export function deleteNotepadtypeById (parameter) {
  return axios({
    method: 'post',
    url: '/basic/notepadtype/deleteNotepadtypeById',
    data: parameter
  })
}

export function listNotepadtypeAll () {
  return axios({
    method: 'post',
    url: '/basic/notepadtype/listAll'
  })
}