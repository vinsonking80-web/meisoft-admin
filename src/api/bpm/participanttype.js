import { axios } from '@/utils/request'

export function listParticipantType (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/participantType/listParticipantType',
    data: parameter
  });
}