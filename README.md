# TalentCortex - Complete HR Design & Workforce Planning Platform

A full-stack enterprise platform for HR design, workforce planning, and organizational development powered by AI.

## 🎯 Overview

TalentCortex is a comprehensive platform that combines organizational design, workforce planning, job architecture, skills management, and AI-powered insights into one integrated solution.

### Key Features

- **Org Design Studio**: Interactive org charts with drag-and-drop, analytics, and AI recommendations
- **Workforce Planning**: Demand/supply modeling, gap analysis, and scenario planning
- **Job Architect**: Job families, roles, descriptions, and KPIs with AI generation
- **Skill Sense**: Competency frameworks and skills taxonomy management
- **Pathway Navigator**: Career pathways and learning journey planning
- **AI Assistant (Henshaw)**: ChatGPT-powered assistant for HR insights
- **Reports & Analytics**: Comprehensive reporting with export capabilities
- **Scenario Modeling**: Compare multiple organizational scenarios
- **Multi-language Support**: English and Arabic (RTL/LTR)
- **Demo Mode**: Fully functional with seed data

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite for fast builds
- TailwindCSS for styling
- React Router for navigation
- TanStack Query for data fetching
- Zustand for state management
- D3.js for visualizations

**Backend:**
- NestJS (Node.js framework)
- TypeScript
- Prisma ORM
- PostgreSQL database
- Redis for caching
- OpenAI integration
- JWT authentication
- WebSocket support (Socket.IO)

**DevOps:**
- Docker Compose for local development
- Turbo for monorepo builds
- ESLint & Prettier

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker & Docker Compose (for database)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TalentForge
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and update the OpenAI API key if you want to enable AI features:
```
OPENAI_API_KEY=your-actual-openai-api-key
```

4. Start the database:
```bash
npm run docker:up
```

5. Generate Prisma client and push schema:
```bash
npm run db:generate
npm run db:push
```

6. Seed the database with demo data:
```bash
npm run db:seed
```

7. Start the development servers:
```bash
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs

### Demo Credentials

```
Email: admin@talentforge.demo
Password: demo123
```

Other demo accounts:
- Manager: manager@talentforge.demo / demo123
- User: user@talentforge.demo / demo123

## 📁 Project Structure

```
TalentForge/
├── apps/
│   ├── web/                 # React frontend application
│   │   ├── src/
│   │   │   ├── components/  # Reusable UI components
│   │   │   ├── pages/       # Page components
│   │   │   ├── stores/      # Zustand state stores
│   │   │   ├── App.tsx      # Main app component
│   │   │   └── main.tsx     # Entry point
│   │   ├── index.html
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   └── api/                 # NestJS backend application
│       ├── src/
│       │   ├── auth/        # Authentication module
│       │   ├── users/       # User management
│       │   ├── org-design/  # Org design features
│       │   ├── job-architect/     # Job architecture
│       │   ├── skill-sense/       # Skills & competencies
│       │   ├── workforce-planning/
│       │   ├── pathway-navigator/
│       │   ├── ai-assistant/      # AI chatbot
│       │   ├── scenarios/         # Scenario modeling
│       │   ├── reports/           # Reports & analytics
│       │   ├── integrations/      # External integrations
│       │   └── audit/             # Audit logging
│       ├── prisma/
│       │   ├── schema.prisma      # Database schema
│       │   └── seed.ts            # Seed data
│       └── package.json
│
├── packages/
│   ├── shared/              # Shared types and utilities
│   ├── ui/                  # Shared UI components
│   └── config/              # Shared configuration
│
├── docker-compose.yml       # Docker services
├── turbo.json              # Turborepo configuration
├── package.json            # Root package.json
└── README.md
```

## 🎨 Features Overview

### 1. Org Design Studio

- **Interactive Org Charts**: Drag-and-drop org chart builder
- **Multiple Views**: Tree, Matrix, Sunburst, Network visualizations
- **Version Control**: Create and compare multiple org structure versions
- **Analytics**: Span of control, hierarchy depth, vacancy tracking
- **AI Recommendations**: Get AI suggestions for optimal structure

### 2. Workforce Planning

- **Demand Modeling**: Forecast workforce needs by role, location, and period
- **Supply Analysis**: Track current workforce and project supply
- **Gap Analysis**: Identify workforce shortages and surpluses
- **Driver-Based Planning**: Model demand based on revenue, volume, activities
- **Scenario Comparison**: Compare multiple workforce scenarios side-by-side

### 3. Job Architect

- **Job Families**: Organize roles into hierarchical families
- **Role Design**: Define roles with responsibilities and accountabilities
- **AI Job Descriptions**: Generate professional job descriptions with AI
- **KPIs**: Define and track key performance indicators per role
- **Competency Mapping**: Map required competencies to roles

### 4. Skill Sense & Competency Intelligence

- **Competency Framework**: Define core competencies (Technical, Behavioral, Leadership)
- **Skills Taxonomy**: Organize 15,000+ skills into categories
- **Proficiency Levels**: Define skill levels with detailed descriptions
- **Gap Analysis**: Identify skill gaps across the organization
- **Market Intelligence**: Track labor market skills trends

### 5. Pathway Navigator

- **Career Pathways**: Design vertical, lateral, and diagonal career paths
- **Learning Paths**: Create curated learning journeys
- **Course Library**: Manage training courses and providers
- **Certificates**: Track professional certifications
- **Development Planning**: Estimate time-to-readiness for role transitions

### 6. AI Assistant (Henshaw)

- **Conversational AI**: Chat with GPT-4 powered assistant
- **Context-Aware**: Understands your organization's data
- **Quick Actions**:
  - Generate job descriptions
  - Analyze org structure
  - Find skill gaps
  - Compare scenarios
  - Create reports
- **AI Governance**: Track all AI interactions and usage

### 7. Scenario Modeling

- **Unlimited Scenarios**: Create as many scenarios as needed
- **Side-by-Side Comparison**: Compare up to 4 scenarios
- **Cost Impact**: Automatic cost calculations
- **Risk Scoring**: Assess scenario risks
- **Approval Workflows**: Route scenarios for approval
- **Transition Planning**: Generate implementation roadmaps

### 8. Reports & Analytics

- **Report Catalog**: Pre-built reports by category
- **Custom Reports**: Build your own reports
- **Scheduled Reports**: Automate report generation
- **Export Options**: PDF, Excel, PowerPoint
- **Executive Summaries**: AI-generated executive reports
- **Share Links**: Generate secure shareable links

## 🔐 Security Features

- **JWT Authentication**: Secure token-based auth
- **RBAC**: Role-based access control with custom roles
- **SSO Support**: Azure AD, Google, Okta, SAML 2.0
- **MFA**: Two-factor authentication (TOTP)
- **Audit Logs**: Complete audit trail with filtering
- **Encryption**: Data encryption at rest and in transit
- **API Security**: Rate limiting and request validation

## 🌍 Internationalization

- **Languages**: English and Arabic
- **RTL Support**: Full right-to-left layout support
- **Locale Settings**: Timezone and date format configuration
- **Currency**: Multi-currency support

## 📊 Database Schema

The platform uses PostgreSQL with Prisma ORM. Key entities:

- **Organizations & Users**: Multi-tenancy support
- **Org Structure**: Units, Positions, Reporting lines
- **Job Architecture**: Families, Roles, Descriptions, KPIs
- **Competencies & Skills**: Frameworks, Taxonomies, Mappings
- **Workforce Plans**: Demand/Supply models, Gaps
- **Scenarios**: Multiple scenario versions
- **Career Pathways**: Career and learning paths
- **Courses & Certificates**: Learning content
- **AI Conversations**: Chat history and governance
- **Reports**: Catalog and executions
- **Integrations**: HRIS, SSO configurations
- **Audit**: Complete audit trail

## 🔧 Configuration

### Environment Variables

See `.env.example` for all available options. Key variables:

**Application:**
- `APP_MODE`: Set to `demo` for demo mode or `prod` for production
- `PORT`: Backend server port (default: 3001)
- `FRONTEND_URL`: Frontend URL (default: http://localhost:3000)

**Database:**
- `DATABASE_URL`: PostgreSQL connection string

**Authentication:**
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRES_IN`: Token expiration time

**AI (Optional):**
- `OPENAI_API_KEY`: Your OpenAI API key for AI features
- `OPENAI_MODEL`: Model to use (default: gpt-4-turbo-preview)

**SSO (Optional):**
- `AZURE_AD_CLIENT_ID`, `AZURE_AD_CLIENT_SECRET`, `AZURE_AD_TENANT_ID`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run frontend tests
cd apps/web && npm run test

# Run backend tests
cd apps/api && npm run test

# E2E tests
npm run test:e2e
```

## 📦 Building for Production

```bash
# Build all packages
npm run build

# Start production servers
cd apps/api && npm run start
cd apps/web && npm run preview
```

## 🐳 Docker Deployment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is proprietary software.

## 🆘 Support

For issues and questions:
- GitHub Issues: [Create an issue](../../issues)
- Documentation: See `/docs` folder
- Email: support@talentcortex.com

## 🎓 Demo Mode

The application comes with comprehensive demo data including:
- Sample organization (ICT Academy Project)
- 3 demo users with different roles
- Org structure with 4 departments and 20+ positions
- 12 job families and 48 job roles
- 150+ skills and 32 competencies
- 124 courses and 45 certificates
- 18 career pathways and 24 learning paths
- Sample workforce plan and scenarios

Demo mode works without requiring external API keys. AI features will return demo responses instead of calling OpenAI.

## 🔮 Roadmap

- [ ] Mobile applications (iOS/Android)
- [ ] Advanced analytics with ML predictions
- [ ] Integration marketplace
- [ ] White-label capabilities
- [ ] Advanced workflow automation
- [ ] Real-time collaboration features
- [ ] Video learning integration
- [ ] Marketplace for courses and certifications

---

**Built with ❤️ using React, NestJS, and AI**
