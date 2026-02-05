import { axios } from '@/utils/request'


export function listParticipantQueueByTaskDefinitionId (parameter) {
  return axios({
    method: 'post',
    url: '/bpm/participantQueue/listParticipantQueueByTaskDefinitionId',
    params: parameter
  });
}