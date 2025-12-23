// User & Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  USER = 'USER',
  VIEWER = 'VIEWER'
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Organization Types
export interface Organization {
  id: string;
  name: string;
  logo?: string;
  settings: OrganizationSettings;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrganizationSettings {
  primaryColor?: string;
  secondaryColor?: string;
  defaultLanguage: 'en' | 'ar';
  timezone: string;
}

// Org Design Types
export interface OrgUnit {
  id: string;
  name: string;
  code?: string;
  parentId?: string;
  level: number;
  unitType: string;
  headPositionId?: string;
  description?: string;
  capabilities?: string[];
  status: 'ACTIVE' | 'INACTIVE' | 'PLANNED';
  effectiveDate?: Date;
  organizationId: string;
  versionId?: string;
}

export interface Position {
  id: string;
  title: string;
  code?: string;
  unitId: string;
  reportsToId?: string;
  jobRoleId?: string;
  employeeId?: string;
  status: 'FILLED' | 'VACANT' | 'PLANNED';
  fte: number;
  location?: string;
  organizationId: string;
  versionId?: string;
}

export interface OrgChartVersion {
  id: string;
  name: string;
  description?: string;
  isBaseline: boolean;
  createdById: string;
  createdAt: Date;
  organizationId: string;
}

// Job Architecture Types
export interface JobFamily {
  id: string;
  name: string;
  code?: string;
  description?: string;
  parentId?: string;
  organizationId: string;
}

export interface JobRole {
  id: string;
  title: string;
  code?: string;
  familyId: string;
  level?: number;
  grade?: string;
  description?: string;
  responsibilities?: string[];
  accountabilities?: string[];
  requiredSkills?: string[];
  preferredSkills?: string[];
  organizationId: string;
}

export interface JobDescription {
  id: string;
  roleId: string;
  title: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  qualifications: string[];
  generatedByAI: boolean;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Competency & Skills Types
export interface Competency {
  id: string;
  name: string;
  code?: string;
  category: string;
  description?: string;
  type: 'TECHNICAL' | 'BEHAVIORAL' | 'LEADERSHIP';
  organizationId: string;
}

export interface Skill {
  id: string;
  name: string;
  description?: string;
  category: string;
  subcategory?: string;
  proficiencyLevels?: ProficiencyLevel[];
  organizationId: string;
}

export interface ProficiencyLevel {
  level: number;
  name: string;
  description: string;
}

export interface SkillGap {
  skillId: string;
  skillName: string;
  currentLevel: number;
  requiredLevel: number;
  gap: number;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

// Workforce Planning Types
export interface WorkforcePlan {
  id: string;
  name: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  status: 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
  organizationId: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DemandModel {
  id: string;
  planId: string;
  roleId: string;
  period: string;
  demandQty: number;
  drivers: DemandDriver[];
  assumptions?: string;
}

export interface DemandDriver {
  type: 'REVENUE' | 'VOLUME' | 'RATIO' | 'ACTIVITY' | 'PROJECT' | 'AI_IMPACT';
  value: number;
  unit?: string;
  description?: string;
}

export interface SupplyModel {
  id: string;
  planId: string;
  roleId: string;
  period: string;
  currentSupply: number;
  projectedSupply: number;
  attritionRate: number;
  hires: number;
  transfers: number;
}

export interface WorkforceGap {
  roleId: string;
  roleName: string;
  period: string;
  demand: number;
  supply: number;
  gap: number;
  gapPercentage: number;
}

// Scenario Types
export interface Scenario {
  id: string;
  name: string;
  description?: string;
  baselineId?: string;
  status: 'DRAFT' | 'UNDER_REVIEW' | 'APPROVED' | 'IMPLEMENTED';
  costImpact?: number;
  riskScore?: number;
  organizationId: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ScenarioComparison {
  scenarios: Scenario[];
  metrics: ComparisonMetric[];
}

export interface ComparisonMetric {
  name: string;
  values: { scenarioId: string; value: number }[];
  unit?: string;
}

// Career Pathways Types
export interface CareerPathway {
  id: string;
  name: string;
  fromRoleId: string;
  toRoleId: string;
  type: 'VERTICAL' | 'LATERAL' | 'DIAGONAL';
  estimatedTimeMonths: number;
  requiredSkills?: string[];
  developmentActivities?: string[];
  organizationId: string;
}

export interface LearningPath {
  id: string;
  name: string;
  description?: string;
  targetRoleId?: string;
  targetSkillIds?: string[];
  courses: Course[];
  estimatedHours: number;
  organizationId: string;
}

export interface Course {
  id: string;
  title: string;
  description?: string;
  provider?: string;
  duration: number;
  durationUnit: 'HOURS' | 'DAYS' | 'WEEKS';
  skillIds?: string[];
  competencyIds?: string[];
  url?: string;
  organizationId: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuingOrganization: string;
  description?: string;
  validityMonths?: number;
  skillIds?: string[];
  organizationId: string;
}

// Reports & Analytics Types
export interface Report {
  id: string;
  name: string;
  category: string;
  description?: string;
  template: string;
  parameters?: Record<string, any>;
  scheduleConfig?: ReportSchedule;
  organizationId: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReportSchedule {
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY';
  recipients: string[];
  enabled: boolean;
}

export interface ReportExecution {
  id: string;
  reportId: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  result?: any;
  error?: string;
  executedAt: Date;
}

// AI Assistant Types
export interface ChatMessage {
  id: string;
  conversationId: string;
  role: 'USER' | 'ASSISTANT' | 'SYSTEM';
  content: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

export interface Conversation {
  id: string;
  userId: string;
  title?: string;
  context?: {
    projectId?: string;
    scenarioId?: string;
    module?: string;
  };
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AIAction {
  type: 'GENERATE_JOB_DESC' | 'ANALYZE_SPAN' | 'FIND_SKILL_GAPS' | 'COMPARE_SCENARIOS' | 'CREATE_REPORT';
  parameters: Record<string, any>;
  result?: any;
  confidence?: number;
}

// Audit & System Types
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entity: string;
  entityId: string;
  changes?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  organizationId: string;
  createdAt: Date;
}

export interface Permission {
  id: string;
  name: string;
  resource: string;
  action: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'EXECUTE';
  description?: string;
}

export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: Permission[];
  organizationId: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  search?: string;
  filters?: Record<string, any>;
}
