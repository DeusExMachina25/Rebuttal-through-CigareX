import { useState } from 'react';
import AppLayout from './components/AppLayout.jsx';
import { navItems } from './config/navigation.js';
import { usePortalData } from './hooks/usePortalData.js';
import Billing from './pages/Billing.jsx';
import AuditLog from './pages/AuditLog.jsx';
import DataModel from './pages/DataModel.jsx';
import Dashboard from './pages/Dashboard.jsx';
import FieldWorker from './pages/FieldWorker.jsx';
import Notifications from './pages/Notifications.jsx';
import Onboarding from './pages/Onboarding.jsx';
import Passports from './pages/Passports.jsx';
import Pickups from './pages/Pickups.jsx';
import Reports from './pages/Reports.jsx';
import UsersSupport from './pages/UsersSupport.jsx';

const pageMap = {
  dashboard: Dashboard,
  onboarding: Onboarding,
  pickups: Pickups,
  passports: Passports,
  reports: Reports,
  billing: Billing,
  users: UsersSupport,
  notifications: Notifications,
  audit: AuditLog,
  field: FieldWorker,
  data: DataModel
};

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [viewMode, setViewMode] = useState('client');
  const [activeRole, setActiveRole] = useState('client_manager');
  const { data, actions } = usePortalData();
  const ActivePage = pageMap[activePage];
  const activeNav = navItems.find((item) => item.id === activePage) ?? navItems[0];

  return (
    <AppLayout
      activePage={activePage}
      activeNav={activeNav}
      navItems={navItems}
      onNavigate={setActivePage}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      activeRole={activeRole}
      roles={data.roles}
      onRoleChange={setActiveRole}
      onResetData={actions.resetPortalData}
    >
      <ActivePage data={data} actions={actions} viewMode={viewMode} activeRole={activeRole} />
    </AppLayout>
  );
}

export default App;
