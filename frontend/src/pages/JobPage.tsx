import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getJob } from '../api';

import CountertopDrawing from '../components/countertop/CountertopDrawing';

export function JobPage() {
  const id = Number(useParams().id);
  const { data: job, error } = useQuery({ queryKey: ['jobs', id], queryFn: () => getJob(id) });

  if (error) return <p className="errors">{error.message}</p>;
  if (!job) return <p>Loading…</p>;

  return (
    <>
      <h1>{job.customerName}</h1>
      <p className="muted">{job.material}</p>
      <section className="card">
  <h2>Countertop Configuration</h2>



  <CountertopDrawing
  length={job.length}
  width={job.width}
  depth={job.depth}
  selectedShape={job.shape as 'Rectangle' | 'L' | 'U' | null}
  selectedSink={job.sinkType as 'None' | 'Single' | 'Double'}
/>

  <div className="job-details">
    <p><strong>Shape:</strong> {job.shape ?? 'Not specified'}</p>
    <p><strong>Length:</strong> {job.length ?? '-'} inches</p>
    <p><strong>Width:</strong> {job.width ?? '-'} inches</p>
    <p><strong>Depth:</strong> {job.depth ?? '-'} inches</p>
    <p><strong>Material:</strong> {job.material}</p>
    <p><strong>Edge Profile:</strong> {job.edgeProfile ?? '-'}</p>
    <p><strong>Corner Style:</strong> {job.cornerStyle ?? '-'}</p>
    <p><strong>Sink:</strong> {job.sinkType ?? '-'}</p>
  </div>

  <hr />

  <h2>Price Breakdown</h2>

  <div className="job-details">
    <p>Material: ${job.materialCost?.toFixed(2) ?? '0.00'}</p>
    <p>Edge: ${job.edgeCost?.toFixed(2) ?? '0.00'}</p>
    <p>Corner: ${job.cornerCost?.toFixed(2) ?? '0.00'}</p>
    <p>Sink: ${job.sinkCost?.toFixed(2) ?? '0.00'}</p>
  </div>

  <h2>Total: ${job.totalPrice?.toFixed(2) ?? '0.00'}</h2>

  <p className="muted">
    Created: {new Date(job.createdDate).toLocaleString()}
  </p>
  </section>
    </>
  );
}
