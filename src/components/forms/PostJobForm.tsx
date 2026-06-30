import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../ui/Button';
import { Input, TextArea } from '../ui/Input';
import { JobAPI } from '../../api/jobs';

const jobSchema = z.object({
  title: z.string().min(3, { message: 'Job title must be at least 3 characters' }),
  company: z.string().min(2, { message: 'Company name must be at least 2 characters' }),
  description: z.string().min(10, { message: 'Job description must be at least 10 characters' }),
  requirements: z.string().min(10, { message: 'Requirements must be at least 10 characters' }),
});

type JobFormValues = z.infer<typeof jobSchema>;

interface PostJobFormProps {
  onSuccess?: () => void;
}

export const PostJobForm: React.FC<PostJobFormProps> = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<JobFormValues>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: '',
      company: '',
      description: '',
      requirements: '',
    },
  });

  const handlePostJob = async (data: JobFormValues) => {
    setLoading(true);
    try {
      await JobAPI.createJob(data);
      reset();
      onSuccess?.();
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handlePostJob)} noValidate>
      <Input
        label="Job Title"
        id="title"
        {...register('title')}
        error={errors.title?.message}
        disabled={loading}
      />
      <Input
        label="Company Name"
        id="company"
        {...register('company')}
        error={errors.company?.message}
        disabled={loading}
      />
      <TextArea
        label="Job Description"
        id="description"
        rows={4}
        {...register('description')}
        error={errors.description?.message}
        disabled={loading}
      />
      <TextArea
        label="Requirements / Skills"
        id="requirements"
        rows={3}
        {...register('requirements')}
        error={errors.requirements?.message}
        disabled={loading}
      />
      
      <Button type="submit" isLoading={loading} style={{ width: '100%' }}>
        Post Job
      </Button>
    </form>
  );
};
