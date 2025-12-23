import { BookOpen, Award as AwardIcon, TrendingUp, GraduationCap } from 'lucide-react';

const PathwayNavigatorPage = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Pathway Navigator (Career & Learning)</h1>
        <p className="text-gray-600">Design integrated career and learning pathways.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Courses Library</h3>
              <p className="text-sm text-gray-600">Available learning courses</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">124</div>
          <p className="text-sm text-gray-600">Total courses</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <AwardIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Certificates Library</h3>
              <p className="text-sm text-gray-600">Professional certifications</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">45</div>
          <p className="text-sm text-gray-600">Total certificates</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Career Pathways</h3>
              <p className="text-sm text-gray-600">Career progression paths</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">18</div>
          <p className="text-sm text-gray-600">Defined pathways</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Learning Pathways</h3>
              <p className="text-sm text-gray-600">Curated learning journeys</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">24</div>
          <p className="text-sm text-gray-600">Learning paths</p>
        </div>
      </div>
    </div>
  );
};

export default PathwayNavigatorPage;
