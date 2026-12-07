
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getJobs } from '../api';

export function JobsPage() {
  const { data: jobs, error, isLoading } = useQuery({
    queryKey: ['jobs'],
    queryFn: getJobs,
  });

  if (isLoading) return <p>Loading jobs...</p>;
  if (error) return <p className="errors">{error.message}</p>;
  if (!jobs) return null;

  const totalRevenue = jobs.reduce(
    (total, job) => total + (job.totalPrice ?? 0),
    0
  );

  return (
    <section className="jobs-page">
      <div className="jobs-heading">
        <div>
          <p className="page-eyebrow">WORKSPACE</p>
          <h1>Countertop jobs</h1>
          <p className="page-description">
            Manage your customer estimates and countertop projects.
          </p>
        </div>

        <Link to="/jobs/new" className="button">
          + New job
        </Link>
      </div>

      <div className="jobs-summary">
        <div className="summary-card">
          <span>Total jobs</span>
          <strong>{jobs.length}</strong>
          <small>Saved projects</small>
        </div>

        <div className="summary-card">
          <span>Total estimated value</span>
          <strong>
            ${totalRevenue.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </strong>
          <small>Across all saved jobs</small>
        </div>
      </div>

      <div className="jobs-section-heading">
        <div>
          <h2>Recent jobs</h2>
          <p>Your saved countertop estimates</p>
        </div>
        <span className="jobs-count">{jobs.length} jobs</span>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-jobs">
          <h3>No jobs yet</h3>
          <p>Create your first countertop estimate to get started.</p>
          <Link to="/jobs/new" className="button">
            Create your first job
          </Link>
        </div>
      ) : (
        <div className="jobs-table-wrapper">
          <table className="jobs-table">
            <thead>
              <tr>
                <th>JOB</th>
                <th>CUSTOMER</th>
                <th>SHAPE</th>
                <th>MATERIAL</th>
                <th>DATE CREATED</th>
                <th>ESTIMATED PRICE</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td className="job-id">#{job.id}</td>
                  <td className="customer-cell">{job.customerName}</td>
                  <td>{job.shape ?? '—'}</td>
                  <td>
                    <span className="material-tag">{job.material}</span>
                  </td>
                  <td>
                    {new Date(job.createdDate).toLocaleDateString()}
                  </td>
                  <td className="price-cell">
                    {job.totalPrice == null
                      ? '—'
                      : `$${job.totalPrice.toFixed(2)}`}
                  </td>
                  <td>
                    <Link to={`/jobs/${job.id}`} className="view-job-link">
                      View details →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
