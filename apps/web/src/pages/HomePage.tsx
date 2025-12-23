import { Network, Users, Briefcase, Award, MapIcon, CheckCircle2, UserCheck, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  const modules = [
    {
      title: 'Org Design Studio',
      description: 'Design and analyze organizational structures.',
      icon: Network,
      color: 'bg-blue-500',
      features: [
        { label: 'Organizational Charts', path: '/org-design' },
        { label: 'Functional Statements', path: '/org-design' },
        { label: 'Org Analytics', path: '/org-design' },
      ],
    },
    {
      title: 'Workforce Planning Studio',
      description: 'Plan workforce demand and supply, identify gaps, and compare what-if scenarios.',
      icon: Users,
      color: 'bg-green-500',
      features: [
        { label: 'Supply Analysis', path: '/workforce-planning' },
        { label: 'Demand Analysis', path: '/workforce-planning' },
        { label: 'Workforce Analytics', path: '/workforce-planning' },
      ],
    },
    {
      title: 'Job Architect',
      description: 'Design roles with complete clarity and structure.',
      icon: Briefcase,
      color: 'bg-purple-500',
      features: [
        { label: 'Job Families', path: '/job-architect' },
        { label: 'Job Roles & Descriptions', path: '/job-architect' },
      ],
    },
    {
      title: 'Skill Sense & Competency Intelligence',
      description: 'Manage skills and competencies.',
      icon: Award,
      color: 'bg-orange-500',
      features: [
        { label: 'Competency Framework', path: '/skill-sense' },
        { label: 'Competency Dictionaries', path: '/skill-sense' },
        { label: 'Skills Taxonomy', path: '/skill-sense' },
        { label: 'Skills Dictionary', path: '/skill-sense' },
      ],
    },
    {
      title: 'Pathway Navigator (Career & Learning)',
      description: 'Design integrated career and learning pathways with structures, jobs, skills, and competencies.',
      icon: MapIcon,
      color: 'bg-pink-500',
      features: [
        { label: 'Courses Library', path: '/pathway-navigator' },
        { label: 'Certificates Library', path: '/pathway-navigator' },
        { label: 'Career Pathways', path: '/pathway-navigator' },
        { label: 'Learning Pathways', path: '/pathway-navigator' },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 mb-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          ICT Academy Project
        </h1>
        <p className="text-primary-100 mb-6">Welcome back! 👋</p>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-3xl font-bold">25</p>
                <p className="text-sm text-primary-100">Tasks Completed</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-3xl font-bold">4</p>
                <p className="text-sm text-primary-100">Team Members</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-3xl font-bold">2</p>
                <p className="text-sm text-primary-100">Deadlines This Week</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <div key={module.title} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 ${module.color} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {module.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {module.description}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {module.features.map((feature) => (
                  <button
                    key={feature.label}
                    onClick={() => navigate(feature.path)}
                    className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 border border-gray-200 text-sm text-gray-700 hover:text-primary-600 hover:border-primary-200 transition-colors"
                  >
                    {feature.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HomePage;
