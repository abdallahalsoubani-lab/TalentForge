import { Briefcase, FileText } from 'lucide-react';

const JobArchitectPage = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Architect</h1>
        <p className="text-gray-600">Design roles with complete clarity and structure.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Job Families</h3>
              <p className="text-sm text-gray-600">Organize roles into families</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">12</div>
          <p className="text-sm text-gray-600">Active job families</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Job Roles & Descriptions</h3>
              <p className="text-sm text-gray-600">Define roles and responsibilities</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">48</div>
          <p className="text-sm text-gray-600">Total job roles</p>
        </div>
      </div>
    </div>
  );
};

export default JobArchitectPage;
