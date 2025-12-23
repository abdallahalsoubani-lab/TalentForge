import { Settings, Shield, Bot, HelpCircle } from 'lucide-react';

const SettingsPage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your organization settings and preferences.</p>
      </div>

      <div className="space-y-4">
        <div className="card flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">General Settings</h3>
              <p className="text-sm text-gray-600">Organization info, branding, timezone</p>
            </div>
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Security</h3>
              <p className="text-sm text-gray-600">SSO, MFA, audit logs</p>
            </div>
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Bot className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Setup</h3>
              <p className="text-sm text-gray-600">OpenAI API configuration</p>
            </div>
          </div>
        </div>

        <div className="card flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Help & Support</h3>
              <p className="text-sm text-gray-600">Documentation and support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
