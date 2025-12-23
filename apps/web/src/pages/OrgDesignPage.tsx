import { useState } from 'react';
import { Network, FileText, BarChart3 } from 'lucide-react';

const OrgDesignPage = () => {
  const [activeTab, setActiveTab] = useState('charts');

  const tabs = [
    { id: 'charts', label: 'Organizational Charts', icon: Network },
    { id: 'statements', label: 'Functional Statements', icon: FileText },
    { id: 'analytics', label: 'Org Analytics', icon: BarChart3 },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Org Design Studio</h1>
        <p className="text-gray-600">Design and analyze organizational structures.</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 mb-6">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="card">
        {activeTab === 'charts' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Organizational Charts</h2>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-12 text-center">
              <Network className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">
                Real-time drag-and-drop org charts with multiple view modes
              </p>
              <ul className="text-left max-w-md mx-auto space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Real-time drag-and-drop org charts
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Structure recommendations by AI
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  AI-drafted functional statements
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 bg-blue-500 rounded flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  Organizational analytics: span of control, hierarchy, capabilities distributions, activities analysis
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'statements' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Functional Statements</h2>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-12 text-center">
              <FileText className="w-16 h-16 text-purple-500 mx-auto mb-4" />
              <p className="text-gray-600">
                AI-drafted functional statements for organizational units
              </p>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Org Analytics</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Total Units</p>
                <p className="text-2xl font-bold text-blue-600">24</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Total Positions</p>
                <p className="text-2xl font-bold text-green-600">156</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Vacant</p>
                <p className="text-2xl font-bold text-orange-600">12</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Avg Span</p>
                <p className="text-2xl font-bold text-purple-600">5.2</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrgDesignPage;
