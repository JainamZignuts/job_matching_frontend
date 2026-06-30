/**
 * Job API wrapper
 */
import { api } from './index';
import { JOB_ENDPOINTS } from '../config/endpoints/jobs.config';

export const JobAPI = {
  createJob: async (jobData: any) => {
    const endpoint = {
      method: 'POST',
      url: JOB_ENDPOINTS.CREATE_JOB,
      module: 'jobs',
      showToast: true,
      ToastMessages: {
        '200': 'Job posted successfully!',
        '201': 'Job created successfully!',
      },
    };
    const response = await api({ endpoint, payloadData: jobData });
    return response.data;
  },

  getMyJobs: async () => {
    const endpoint = {
      method: 'GET',
      url: JOB_ENDPOINTS.GET_MY_JOBS,
      module: 'jobs',
      showToast: false,
    };
    const response = await api({ endpoint });
    return response.data;
  },

  toggleActive: async (jobId: string) => {
    const endpoint = {
      method: 'PATCH',
      url: `${JOB_ENDPOINTS.TOGGLE_ACTIVE}/${jobId}/toggle-active`,
      module: 'jobs',
      showToast: true,
      ToastMessages: {
        '200': 'Job status updated successfully!',
      },
    };
    const response = await api({ endpoint });
    return response.data;
  },

  deleteJob: async (jobId: string) => {
    const endpoint = {
      method: 'DELETE',
      url: `${JOB_ENDPOINTS.DELETE_JOB}/${jobId}`,
      module: 'jobs',
      showToast: true,
      ToastMessages: {
        '200': 'Job deleted successfully!',
      },
    };
    const response = await api({ endpoint });
    return response.data;
  },
};
