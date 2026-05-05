import { Headphones } from 'lucide-react';
import { useState } from 'react';
import Badge from '../components/Badge.jsx';
import Card from '../components/Card.jsx';
import DataTable from '../components/DataTable.jsx';

function UsersSupport({ data, actions, activeRole }) {
  const [caseDraft, setCaseDraft] = useState({
    title: '',
    priority: 'Medium'
  });

  function handleSubmit(event) {
    event.preventDefault();
    if (!caseDraft.title) return;
    actions.createSupportCase(caseDraft);
    setCaseDraft({ title: '', priority: 'Medium' });
  }

  return (
    <div className="page-grid">
      <Card>
        <div className="section-head">
          <div>
            <p className="eyebrow">Access</p>
            <h2>User roles</h2>
          </div>
        </div>
        <div className="stack-list">
          {data.roles.map((role) => (
            <article key={role.id} className={`list-item ${role.id === activeRole ? 'highlight-item' : ''}`}>
              <div>
                <strong>{role.label}</strong>
                <span>{role.scope}: {role.description}</span>
              </div>
              <Badge>{role.id === activeRole ? 'Active role' : role.scope}</Badge>
            </article>
          ))}
        </div>
      </Card>

      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Authentication model</p>
            <h2>Users and permissions</h2>
          </div>
        </div>
        <div className="stack-list permission-list">
          {data.users.map((user) => (
            <article key={user.id} className="list-item">
              <div>
                <strong>{user.role}</strong>
                <span>{user.access}</span>
                <small>{user.permissions.join(' | ')}</small>
              </div>
              <Badge>{user.status}</Badge>
            </article>
          ))}
        </div>
      </Card>

      <Card className="span-2">
        <div className="section-head">
          <div>
            <p className="eyebrow">Issue escalation</p>
            <h2>Support and verification cases</h2>
          </div>
          <button className="primary-button" type="submit" form="support-case-form"><Headphones size={16} /> Open case</button>
        </div>
        <form id="support-case-form" className="form-grid support-form" onSubmit={handleSubmit}>
          <label>
            Issue or request
            <input
              value={caseDraft.title}
              onChange={(event) => setCaseDraft({ ...caseDraft, title: event.target.value })}
              placeholder="e.g. Missed pickup, report request, weight dispute"
            />
          </label>
          <label>
            Priority
            <select
              value={caseDraft.priority}
              onChange={(event) => setCaseDraft({ ...caseDraft, priority: event.target.value })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
        </form>
        <DataTable
          columns={[
            { key: 'id', label: 'Case' },
            { key: 'title', label: 'Issue' },
            { key: 'owner', label: 'Owner' },
          { key: 'priority', label: 'Priority' },
            { key: 'status', label: 'Status', render: (row) => <Badge>{row.status}</Badge> },
            {
              key: 'action',
              label: 'Action',
              render: (row) => (
                <button className="table-button" type="button" onClick={() => actions.resolveSupportCase(row.id)}>
                  Resolve
                </button>
              )
            }
          ]}
          rows={data.supportCases}
        />
      </Card>
    </div>
  );
}

export default UsersSupport;
