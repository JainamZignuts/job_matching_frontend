/**
 * Candidate API wrapper
 */
import { api } from './index';
import { CANDIDATE_ENDPOINTS } from '../config/endpoints/candidates.config';

export const CandidateAPI = {
  findMatches: async (cvText: string) => {
    const endpoint = {
      method: 'POST',
      url: CANDIDATE_ENDPOINTS.FIND_MATCHES,
      module: 'candidates',
      showToast: false,
    };
    const response = await api({ endpoint, payloadData: { cvText } });
    return response.data;
  },

  uploadResume: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const endpoint = {
      method: 'POST',
      url: CANDIDATE_ENDPOINTS.UPLOAD_RESUME,
      module: 'candidates',
      isMultipart: true,
      showToast: true,
      dynamicMessage: 'Resume parsed successfully!',
    };
    const response = await api({ endpoint, payloadData: formData });
    return response?.data;
  },
};
