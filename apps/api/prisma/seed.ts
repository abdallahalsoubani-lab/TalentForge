import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create demo organization
  const organization = await prisma.organization.upsert({
    where: { slug: 'ict-academy' },
    update: {},
    create: {
      name: 'ICT Academy Project',
      slug: 'ict-academy',
      logo: null,
      settings: {
        primaryColor: '#3B82F6',
        secondaryColor: '#10B981',
        defaultLanguage: 'en',
        timezone: 'UTC',
      },
    },
  });

  console.log('✅ Organization created');

  // Create demo users
  const password = await bcrypt.hash('demo123', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@talentforge.demo' },
    update: {},
    create: {
      email: 'admin@talentforge.demo',
      password,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
      organizationId: organization.id,
      isActive: true,
    },
  });

  const managerUser = await prisma.user.upsert({
    where: { email: 'manager@talentforge.demo' },
    update: {},
    create: {
      email: 'manager@talentforge.demo',
      password,
      firstName: 'Manager',
      lastName: 'User',
      role: 'MANAGER',
      organizationId: organization.id,
      isActive: true,
    },
  });

  const regularUser = await prisma.user.upsert({
    where: { email: 'user@talentforge.demo' },
    update: {},
    create: {
      email: 'user@talentforge.demo',
      password,
      firstName: 'Regular',
      lastName: 'User',
      role: 'USER',
      organizationId: organization.id,
      isActive: true,
    },
  });

  console.log('✅ Users created');

  // Create demo project
  const project = await prisma.project.create({
    data: {
      name: 'ICT Academy Project',
      description: 'Main organizational transformation project',
      status: 'ACTIVE',
      tasksCompleted: 25,
      teamMembersCount: 4,
      deadlinesCount: 2,
      organizationId: organization.id,
    },
  });

  console.log('✅ Project created');

  // Create org chart version
  const orgVersion = await prisma.orgChartVersion.create({
    data: {
      name: 'Current Structure',
      description: 'Current organizational structure',
      isBaseline: true,
      organizationId: organization.id,
      createdById: adminUser.id,
    },
  });

  console.log('✅ Org chart version created');

  // Create org units
  const executiveUnit = await prisma.orgUnit.create({
    data: {
      name: 'Executive Office',
      code: 'EXEC',
      level: 0,
      unitType: 'EXECUTIVE',
      description: 'Executive leadership team',
      capabilities: ['Strategy', 'Leadership', 'Governance'],
      status: 'ACTIVE',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  const itUnit = await prisma.orgUnit.create({
    data: {
      name: 'Information Technology',
      code: 'IT',
      parentId: executiveUnit.id,
      level: 1,
      unitType: 'DEPARTMENT',
      description: 'IT department responsible for technology infrastructure',
      capabilities: ['Software Development', 'Infrastructure', 'Security'],
      status: 'ACTIVE',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  const hrUnit = await prisma.orgUnit.create({
    data: {
      name: 'Human Resources',
      code: 'HR',
      parentId: executiveUnit.id,
      level: 1,
      unitType: 'DEPARTMENT',
      description: 'HR department managing talent and people operations',
      capabilities: ['Talent Acquisition', 'Learning & Development', 'Compensation'],
      status: 'ACTIVE',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  const financeUnit = await prisma.orgUnit.create({
    data: {
      name: 'Finance',
      code: 'FIN',
      parentId: executiveUnit.id,
      level: 1,
      unitType: 'DEPARTMENT',
      description: 'Finance department managing financial operations',
      capabilities: ['Financial Planning', 'Accounting', 'Budgeting'],
      status: 'ACTIVE',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  console.log('✅ Org units created');

  // Create job families
  const techFamily = await prisma.jobFamily.create({
    data: {
      name: 'Technology',
      code: 'TECH',
      description: 'Technology and engineering roles',
      organizationId: organization.id,
    },
  });

  const hrFamily = await prisma.jobFamily.create({
    data: {
      name: 'Human Resources',
      code: 'HR',
      description: 'HR and people management roles',
      organizationId: organization.id,
    },
  });

  const financeFamily = await prisma.jobFamily.create({
    data: {
      name: 'Finance',
      code: 'FIN',
      description: 'Finance and accounting roles',
      organizationId: organization.id,
    },
  });

  console.log('✅ Job families created');

  // Create job roles
  const softwareEngineerRole = await prisma.jobRole.create({
    data: {
      title: 'Software Engineer',
      code: 'SE',
      familyId: techFamily.id,
      level: 2,
      grade: 'P2',
      description: 'Develops and maintains software applications',
      responsibilities: [
        'Design and develop software features',
        'Write clean, maintainable code',
        'Participate in code reviews',
        'Collaborate with cross-functional teams',
      ],
      accountabilities: [
        'Code quality and testing',
        'Meeting project deadlines',
        'Technical documentation',
      ],
      requiredSkills: ['JavaScript', 'TypeScript', 'React', 'Node.js'],
      preferredSkills: ['GraphQL', 'Docker', 'AWS'],
      organizationId: organization.id,
    },
  });

  const hrManagerRole = await prisma.jobRole.create({
    data: {
      title: 'HR Manager',
      code: 'HRM',
      familyId: hrFamily.id,
      level: 3,
      grade: 'M1',
      description: 'Manages HR operations and team',
      responsibilities: [
        'Lead HR team and operations',
        'Develop and implement HR policies',
        'Manage talent acquisition and retention',
        'Oversee employee relations',
      ],
      accountabilities: [
        'Team performance and development',
        'HR compliance',
        'Employee satisfaction',
      ],
      requiredSkills: ['HR Management', 'Leadership', 'Employee Relations'],
      preferredSkills: ['HRIS Systems', 'Data Analytics'],
      organizationId: organization.id,
    },
  });

  const financeAnalystRole = await prisma.jobRole.create({
    data: {
      title: 'Finance Analyst',
      code: 'FA',
      familyId: financeFamily.id,
      level: 2,
      grade: 'P2',
      description: 'Analyzes financial data and provides insights',
      responsibilities: [
        'Prepare financial reports and analysis',
        'Support budgeting and forecasting',
        'Analyze financial performance',
        'Provide recommendations for improvement',
      ],
      accountabilities: [
        'Accuracy of financial reports',
        'Timely delivery of analysis',
        'Data quality',
      ],
      requiredSkills: ['Financial Analysis', 'Excel', 'SQL'],
      preferredSkills: ['Power BI', 'Python', 'Tableau'],
      organizationId: organization.id,
    },
  });

  console.log('✅ Job roles created');

  // Create positions
  const ceoPosition = await prisma.position.create({
    data: {
      title: 'Chief Executive Officer',
      code: 'CEO-001',
      unitId: executiveUnit.id,
      status: 'FILLED',
      fte: 1.0,
      location: 'Head Office',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  const citoPosition = await prisma.position.create({
    data: {
      title: 'Chief Information Technology Officer',
      code: 'CITO-001',
      unitId: itUnit.id,
      reportsToId: ceoPosition.id,
      status: 'FILLED',
      fte: 1.0,
      location: 'Head Office',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  const sePosition1 = await prisma.position.create({
    data: {
      title: 'Senior Software Engineer',
      code: 'SE-001',
      unitId: itUnit.id,
      reportsToId: citoPosition.id,
      jobRoleId: softwareEngineerRole.id,
      status: 'FILLED',
      fte: 1.0,
      location: 'Head Office',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  const sePosition2 = await prisma.position.create({
    data: {
      title: 'Software Engineer',
      code: 'SE-002',
      unitId: itUnit.id,
      reportsToId: citoPosition.id,
      jobRoleId: softwareEngineerRole.id,
      status: 'VACANT',
      fte: 1.0,
      location: 'Remote',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  const hrManagerPosition = await prisma.position.create({
    data: {
      title: 'HR Manager',
      code: 'HRM-001',
      unitId: hrUnit.id,
      reportsToId: ceoPosition.id,
      jobRoleId: hrManagerRole.id,
      status: 'FILLED',
      fte: 1.0,
      location: 'Head Office',
      organizationId: organization.id,
      versionId: orgVersion.id,
    },
  });

  console.log('✅ Positions created');

  // Create competencies
  const technicalCompetency = await prisma.competency.create({
    data: {
      name: 'Software Development',
      code: 'COMP-TECH-001',
      category: 'Technical',
      description: 'Ability to design and develop software solutions',
      type: 'TECHNICAL',
      organizationId: organization.id,
    },
  });

  const leadershipCompetency = await prisma.competency.create({
    data: {
      name: 'Team Leadership',
      code: 'COMP-LEAD-001',
      category: 'Leadership',
      description: 'Ability to lead and motivate teams',
      type: 'LEADERSHIP',
      organizationId: organization.id,
    },
  });

  const communicationCompetency = await prisma.competency.create({
    data: {
      name: 'Communication',
      code: 'COMP-BEH-001',
      category: 'Behavioral',
      description: 'Effective communication skills',
      type: 'BEHAVIORAL',
      organizationId: organization.id,
    },
  });

  console.log('✅ Competencies created');

  // Create skills
  const reactSkill = await prisma.skill.create({
    data: {
      name: 'React',
      description: 'React JavaScript library for building user interfaces',
      category: 'Frontend Development',
      subcategory: 'JavaScript Frameworks',
      proficiencyLevels: [
        { level: 1, name: 'Beginner', description: 'Basic understanding of React concepts' },
        { level: 2, name: 'Intermediate', description: 'Can build simple React applications' },
        { level: 3, name: 'Advanced', description: 'Can build complex React applications' },
        { level: 4, name: 'Expert', description: 'Deep expertise in React and ecosystem' },
      ],
      organizationId: organization.id,
    },
  });

  const nodejsSkill = await prisma.skill.create({
    data: {
      name: 'Node.js',
      description: 'Node.js runtime for server-side JavaScript',
      category: 'Backend Development',
      subcategory: 'Runtime Environments',
      proficiencyLevels: [
        { level: 1, name: 'Beginner', description: 'Basic Node.js knowledge' },
        { level: 2, name: 'Intermediate', description: 'Can build APIs with Node.js' },
        { level: 3, name: 'Advanced', description: 'Advanced Node.js development' },
        { level: 4, name: 'Expert', description: 'Expert-level Node.js knowledge' },
      ],
      organizationId: organization.id,
    },
  });

  const pythonSkill = await prisma.skill.create({
    data: {
      name: 'Python',
      description: 'Python programming language',
      category: 'Programming',
      subcategory: 'Languages',
      proficiencyLevels: [
        { level: 1, name: 'Beginner', description: 'Basic Python syntax' },
        { level: 2, name: 'Intermediate', description: 'Can write Python applications' },
        { level: 3, name: 'Advanced', description: 'Advanced Python development' },
        { level: 4, name: 'Expert', description: 'Python expert' },
      ],
      organizationId: organization.id,
    },
  });

  console.log('✅ Skills created');

  // Create courses
  const reactCourse = await prisma.course.create({
    data: {
      title: 'React Complete Guide',
      description: 'Comprehensive React course covering all concepts',
      provider: 'Udemy',
      duration: 40,
      durationUnit: 'HOURS',
      url: 'https://udemy.com/react-complete-guide',
      organizationId: organization.id,
    },
  });

  const nodeCourse = await prisma.course.create({
    data: {
      title: 'Node.js Masterclass',
      description: 'Master Node.js development',
      provider: 'Coursera',
      duration: 30,
      durationUnit: 'HOURS',
      url: 'https://coursera.org/nodejs-masterclass',
      organizationId: organization.id,
    },
  });

  const leadershipCourse = await prisma.course.create({
    data: {
      title: 'Leadership Essentials',
      description: 'Essential leadership skills for managers',
      provider: 'LinkedIn Learning',
      duration: 20,
      durationUnit: 'HOURS',
      url: 'https://linkedin.com/learning/leadership-essentials',
      organizationId: organization.id,
    },
  });

  console.log('✅ Courses created');

  // Create learning paths
  const frontendPath = await prisma.learningPath.create({
    data: {
      name: 'Frontend Developer Path',
      description: 'Complete path to become a frontend developer',
      targetRoleId: softwareEngineerRole.id,
      estimatedHours: 120,
      organizationId: organization.id,
    },
  });

  await prisma.learningPathCourse.create({
    data: {
      learningPathId: frontendPath.id,
      courseId: reactCourse.id,
      order: 1,
    },
  });

  console.log('✅ Learning paths created');

  // Create career pathways
  await prisma.careerPathway.create({
    data: {
      name: 'Software Engineer to Senior Engineer',
      fromRoleId: softwareEngineerRole.id,
      toRoleId: softwareEngineerRole.id,
      type: 'VERTICAL',
      estimatedTimeMonths: 24,
      requiredSkills: ['Advanced React', 'System Design', 'Mentoring'],
      developmentActivities: [
        'Lead technical projects',
        'Mentor junior engineers',
        'Complete advanced training',
      ],
      organizationId: organization.id,
    },
  });

  console.log('✅ Career pathways created');

  // Create workforce plan
  const workforcePlan = await prisma.workforcePlan.create({
    data: {
      name: '2024 Workforce Plan',
      description: 'Strategic workforce plan for 2024',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-12-31'),
      status: 'ACTIVE',
      organizationId: organization.id,
      createdById: adminUser.id,
    },
  });

  console.log('✅ Workforce plan created');

  // Create scenario
  await prisma.scenario.create({
    data: {
      name: 'Growth Scenario - Expand IT Team',
      description: 'Scenario for expanding IT team by 30%',
      status: 'UNDER_REVIEW',
      costImpact: 500000,
      riskScore: 3.5,
      data: {
        newPositions: 5,
        departments: ['IT'],
        timeline: '6 months',
      },
      organizationId: organization.id,
      createdById: adminUser.id,
    },
  });

  console.log('✅ Scenarios created');

  console.log('🎉 Seed completed successfully!');
  console.log('\n📝 Demo credentials:');
  console.log('Admin: admin@talentforge.demo / demo123');
  console.log('Manager: manager@talentforge.demo / demo123');
  console.log('User: user@talentforge.demo / demo123');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
