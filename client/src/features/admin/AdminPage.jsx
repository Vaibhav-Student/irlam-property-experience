import AdminSidebar, { AdminTop } from '../../shared/components/AdminSidebar';
import './AdminPage.css';

export default function AdminPage({ title, children, actions, description }) {
  return <div className="admin-root flex">
    <AdminSidebar />
    <main className="admin-main flex-1 agency">
      <AdminTop title={title} />
      <div className="agency-body">
        <header><div><h1>{title}</h1>{description && <p className="page-note">{description}</p>}</div>{actions}</header>
        {children}
      </div>
    </main>
  </div>;
}

export function RequestState({ request, children }) {
  if (request.error) return <div className="load-message" role="alert">{request.error} <button onClick={request.reload}>Retry</button></div>;
  if (request.data === undefined) return <div className="load-message" role="status"><span className="skeleton" />Loading…</div>;
  return children(request.data);
}
