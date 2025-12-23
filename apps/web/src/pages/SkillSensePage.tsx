import { Award, BookOpen, Target, Database } from 'lucide-react';

const SkillSensePage = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Skill Sense & Competency Intelligence</h1>
        <p className="text-gray-600">Manage skills and competencies.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Competency Framework</h3>
              <p className="text-sm text-gray-600">Core competencies</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">32</div>
          <p className="text-sm text-gray-600">Total competencies</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Competency Dictionaries</h3>
              <p className="text-sm text-gray-600">Standardized definitions</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Skills Taxonomy</h3>
              <p className="text-sm text-gray-600">Organized skill categories</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-2">150+</div>
          <p className="text-sm text-gray-600">Skills in taxonomy</p>
        </div>

        <div className="card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Database className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Skills Dictionary</h3>
              <p className="text-sm text-gray-600">Skill definitions & levels</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillSensePage;
