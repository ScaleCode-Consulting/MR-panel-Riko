import React, { useCallback, useEffect, useState } from 'react';
import { setUnauthorizedHandler } from '../../api/client';
import { authApi } from '../../api/mrService';
import {
  ActivityIcon,
  CalendarCheckIcon,
  DashboardIcon,
  DoctorIcon,
  HistoryIcon,
  RikoBrandLogo,
  ShopIcon,
  UserIcon,
} from '../IconsAndMotifs';
import { MrActivityHistory } from './MrActivityHistory';
import { MrDashboard } from './MrDashboard';
import { MrDoctors } from './MrDoctors';
import { MrLoginScreen } from './MrLoginScreen';
import { MrLogVisit } from './MrLogVisit';
import { MrProfile } from './MrProfile';
import { MrRecordActivity } from './MrRecordActivity';
import { MrShops } from './MrShops';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'My Dashboard', Icon: DashboardIcon },
  { id: 'doctors', label: 'Doctors', Icon: DoctorIcon },
  { id: 'shops', label: 'Medical Shops', Icon: ShopIcon },
  { id: 'log-visit', label: 'Log Visit', Icon: CalendarCheckIcon },
  { id: 'record-activity', label: 'Sale / Collection', Icon: ActivityIcon },
  { id: 'history', label: 'Activity History', Icon: HistoryIcon },
  { id: 'profile', label: 'My Profile', Icon: UserIcon },
];

const MOBILE_BOTTOM_ITEMS = [
  { id: 'dashboard', label: 'Home', Icon: DashboardIcon },
  { id: 'doctors', label: 'Doctors', Icon: DoctorIcon },
  { id: 'shops', label: 'Shops', Icon: ShopIcon },
  { id: 'log-visit', label: 'Visit', Icon: CalendarCheckIcon },
  { id: 'history', label: 'History', Icon: HistoryIcon },
];

export function MrPortal({ onBackToSite }) {
  const [checkingSession, setCheckingSession] = useState(true);
  const [user, setUser] = useState(null);
  const [sessionNotice, setSessionNotice] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tabOptions, setTabOptions] = useState({});

  const handleUnauthorized = useCallback(() => {
    setUser(null);
    setSessionNotice('Your session has expired. Please sign in again.');
    setActiveTab('dashboard');
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(handleUnauthorized);
    return () => setUnauthorizedHandler(null);
  }, [handleUnauthorized]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await authApi.getSession();
        if (!active) return;
        if (res?.authenticated && res?.user) {
          setUser(res.user);
        } else {
          setUser(null);
        }
      } catch {
        if (active) {
          setUser(null);
          setSessionNotice('Unable to verify session. Please sign in.');
        }
      } finally {
        if (active) setCheckingSession(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleNavigate = (tab, options = {}) => {
    setTabOptions(options);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Clear local state regardless
    } finally {
      setUser(null);
      setSessionNotice('You have been signed out.');
      setActiveTab('dashboard');
    }
  };

  if (checkingSession) {
    return (
      <div className="mr-login-wrap">
        <div className="mr-login-card" style={{ maxWidth: 380, textAlign: 'center' }}>
          <p className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>
            Checking session...
          </p>
          <p style={{ marginTop: 8, fontSize: 14, color: 'var(--color-text-body)' }}>
            Verifying your identity with RIKO Labs.
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <MrLoginScreen
        onLoginSuccess={(loggedInUser) => {
          setSessionNotice('');
          setUser(loggedInUser);
          setActiveTab('dashboard');
        }}
        onBackToSite={onBackToSite}
        sessionNotice={sessionNotice}
      />
    );
  }

  return (
    <div className="mr-portal-shell">
      <header className="mr-topbar">
        <div className="mr-topbar-inner">
          <RikoBrandLogo darkText />

          <div className="mr-topbar-actions">
            <button
              type="button"
              onClick={() => handleNavigate('profile')}
              className="mr-chip-btn"
              aria-label="Open My Profile"
            >
              <UserIcon style={{ width: 16, height: 16 }} />
              <span>{user.employeeId || 'Profile'}</span>
            </button>
            <button
              type="button"
              onClick={onBackToSite}
              className="mr-chip-btn"
            >
              Public Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="mr-chip-btn mr-chip-btn--navy"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mr-workspace">
        <aside className="mr-sidebar" aria-label="MR Portal Navigation">
          {SIDEBAR_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleNavigate(id)}
              className={`mr-nav-btn ${activeTab === id ? 'is-active' : ''}`}
            >
              <Icon style={{ width: 18, height: 18, flexShrink: 0 }} />
              <span>{label}</span>
            </button>
          ))}
        </aside>

        <main>
          {activeTab === 'dashboard' && (
            <MrDashboard user={user} onNavigate={handleNavigate} />
          )}
          {activeTab === 'doctors' && (
            <MrDoctors
              key={tabOptions.openForm ? 'doc-add' : 'doc-list'}
              initialOpenForm={Boolean(tabOptions.openForm)}
            />
          )}
          {activeTab === 'shops' && (
            <MrShops
              key={tabOptions.openForm ? 'shop-add' : 'shop-list'}
              initialOpenForm={Boolean(tabOptions.openForm)}
            />
          )}
          {activeTab === 'log-visit' && <MrLogVisit />}
          {activeTab === 'record-activity' && <MrRecordActivity />}
          {activeTab === 'history' && <MrActivityHistory />}
          {activeTab === 'profile' && <MrProfile user={user} />}
        </main>
      </div>

      <nav className="mr-bottom-nav" aria-label="Mobile MR Navigation">
        {MOBILE_BOTTOM_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => handleNavigate(id)}
            className={`mr-bottom-btn ${activeTab === id ? 'is-active' : ''}`}
          >
            <Icon style={{ width: 18, height: 18 }} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
