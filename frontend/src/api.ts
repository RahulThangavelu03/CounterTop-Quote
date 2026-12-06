export interface Job {
  id: number;
  customerName: string;
  material: string;
  createdDate: string;

  shape: string | null;
  length: number | null;
  width: number | null;
  depth: number | null;

  edgeProfile: string | null;
  cornerStyle: string | null;
  sinkType: string | null;

  materialCost: number | null;
  edgeCost: number | null;
  cornerCost: number | null;
  sinkCost: number | null;
  totalPrice: number | null;
}


export type NewJob = Omit<Job, 'id' | 'createdDate'>;

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const problem = await response.json().catch(() => null);
    const reasons = problem?.errors ? Object.values(problem.errors).flat().join(' ') : '';
    throw new Error(reasons || `Request failed (${response.status})`);
  }
  return response.json();
}

export const getJobs = () => request<Job[]>('/api/jobs');
export const getJob = (id: number) => request<Job>(`/api/jobs/${id}`);
export const createJob = (job: NewJob) => request<Job>('/api/jobs', 'POST', job);
export const updateJob = (job: Job) => request<Job>(`/api/jobs/${job.id}`, 'PUT', job);
