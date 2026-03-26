/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { RepoBrowser } from './components/RepoBrowser';
import { TestWorkspace } from './components/TestWorkspace';
import { CoverageReports } from './components/CoverageReports';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'repo':
        return <RepoBrowser />;
      case 'workspace':
        return <TestWorkspace />;
      case 'reports':
        return <CoverageReports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

