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

  seedJobs: async () => {
    const endpoint = {
      method: 'POST',
      url: JOB_ENDPOINTS.SEED_JOBS,
      module: 'jobs',
      showToast: true,
      ToastMessages: {
        '200': 'Test jobs seeded successfully!',
        '201': 'Test jobs seeded successfully!',
      },
    };
    const response = await api({ endpoint, payloadData: {} });
    return response.data;
  },
};
