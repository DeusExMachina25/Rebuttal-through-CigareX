import { Leaf, RotateCcw } from 'lucide-react';

function AppLayout({
  activePage,
  activeNav,
  navItems,
  onNavigate,
  viewMode,
  onViewModeChange,
  activeRole,
  roles,
  onRoleChange,
  onResetData,
  children
}) {
  const ActiveIcon = activeNav.icon;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Leaf size={22} />
          </div>
          <div>
            <strong>WasteOS</strong>
            <span>Hyderabad portal</span>
          </div>
        </div>

        <nav aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={activePage === item.id ? 'active' : ''}
                onClick={() => onNavigate(item.id)}
                type="button"
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">MVP workspace</p>
            <h1>
              <ActiveIcon size={24} />
              {activeNav.label}
            </h1>
          </div>
          <div className="topbar-controls">
            <div className="mode-switch" aria-label="Portal view mode">
              <button
                className={viewMode === 'client' ? 'selected' : ''}
                onClick={() => onViewModeChange('client')}
                type="button"
              >
                Client
              </button>
              <button
                className={viewMode === 'ops' ? 'selected' : ''}
                onClick={() => onViewModeChange('ops')}
                type="button"
              >
                Ops
              </button>
              <button
                className={viewMode === 'field' ? 'selected' : ''}
                onClick={() => onViewModeChange('field')}
                type="button"
              >
                Field
              </button>
            </div>
            <button className="icon-button" type="button" onClick={onResetData} title="Reset local MVP data">
              <RotateCcw size={16} />
            </button>
          </div>
          <label className="role-select">
            Active role
            <select value={activeRole} onChange={(event) => onRoleChange(event.target.value)}>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>{role.label}</option>
              ))}
            </select>
          </label>
        </header>

        {children}
      </main>
    </div>
  );
}

export default AppLayout;
