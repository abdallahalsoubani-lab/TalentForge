import { TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

const WorkforcePlanningPage = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Workforce Planning Studio</h1>
        <p className="text-gray-600">Plan workforce demand and supply, identify gaps, and compare what-if scenarios.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Supply Analysis</h3>
              <p className="text-sm text-gray-600">Current workforce supply</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">156</div>
          <p className="text-sm text-gray-600">Total FTE</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Demand Analysis</h3>
              <p className="text-sm text-gray-600">Projected demand</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900">181</div>
          <p className="text-sm text-gray-600">Required FTE</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Gap Analysis</h3>
              <p className="text-sm text-gray-600">Workforce gap</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-orange-600">-25</div>
          <p className="text-sm text-gray-600">FTE shortage</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Build workforce demand and supply models</h3>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Breakdown jobs into key activities and demand drivers using AI</h3>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Transform workforce plans into clear, structured dashboards</h3>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">Forecast workforce needs based on assumptions</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkforcePlanningPage;
