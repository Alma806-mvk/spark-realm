// FlowForge AI - Shared API Types and Interfaces

// ==================== USER MANAGEMENT ====================

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  primaryPlatform: WorkflowPlatform;
  plan: SubscriptionPlan;
  createdAt: string;
  lastActiveAt: string;
  onboardingCompleted: boolean;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  emailNotifications: boolean;
  marketingEmails: boolean;
  language: string;
}

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

export type WorkflowPlatform = 'n8n' | 'zapier' | 'make' | 'power_automate';

// ==================== WORKFLOW GENERATION ====================

export interface WorkflowGenerationRequest {
  input: string;
  platform: WorkflowPlatform;
  complexity?: 'simple' | 'medium' | 'complex';
  templateId?: string;
}

export interface WorkflowGenerationResponse {
  success: boolean;
  workflow?: GeneratedWorkflow;
  error?: string;
  usage?: UsageInfo;
}

export interface GeneratedWorkflow {
  id: string;
  title: string;
  description: string;
  platform: WorkflowPlatform;
  code: string; // JSON string of the workflow
  metadata: WorkflowMetadata;
  createdAt: string;
}

export interface WorkflowMetadata {
  nodesCount: number;
  complexity: 'simple' | 'medium' | 'complex';
  estimatedExecutionTime: number; // in seconds
  tags: string[];
  version: string;
}

// ==================== USAGE TRACKING ====================

export interface UsageInfo {
  userId: string;
  currentPeriod: {
    startDate: string;
    endDate: string;
  };
  limits: Record<WorkflowPlatform, number>;
  usage: Record<WorkflowPlatform, number>;
  resetDate: string;
}

export interface UsageLimitResponse {
  allowed: boolean;
  remaining?: number;
  reason?: 'primary_platform_limit' | 'secondary_platform_limit' | 'rate_limit';
  message?: string;
  willTriggerConversion?: boolean;
}

// ==================== SUBSCRIPTION & BILLING ====================

export interface SubscriptionInfo {
  plan: SubscriptionPlan;
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  trialEnd?: string;
  customerId: string;
  subscriptionId: string;
}

export interface PricingTier {
  id: SubscriptionPlan;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  popular?: boolean;
  badge?: string;
  stripePriceId: string;
}

// ==================== ENTERPRISE ====================

export interface EnterpriseLeadCapture {
  company: string;
  email: string;
  role: string;
  companySize: '50-200' | '200-1000' | '1000+';
  useCase: string;
  phone?: string;
  urgency?: 'immediate' | 'next_quarter' | 'exploring';
}

export interface EnterpriseDemoRequest {
  leadId: string;
  requestedDate: string;
  timeZone: string;
  attendees: number;
  specificRequirements?: string[];
}

// ==================== ANALYTICS & TRACKING ====================

export interface AnalyticsEvent {
  event: string;
  userId?: string;
  sessionId: string;
  properties: Record<string, any>;
  timestamp: string;
}

export interface ConversionFunnelData {
  stage: 'visitor' | 'signup' | 'activated' | 'limited' | 'trial' | 'converted';
  userId?: string;
  sessionId: string;
  previousStage?: string;
  timeInStage?: number;
  conversionTrigger?: string;
}

// ==================== WORKFLOW TEMPLATES ====================

export interface WorkflowTemplate {
  id: string;
  title: string;
  description: string;
  category: 'business' | 'marketing' | 'development' | 'sales' | 'support';
  platforms: WorkflowPlatform[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
  tags: string[];
  thumbnail?: string;
  featured: boolean;
  usageCount: number;
}

// ==================== TEAM & COLLABORATION ====================

export interface TeamInvite {
  id: string;
  teamId: string;
  email: string;
  role: 'admin' | 'member' | 'viewer';
  status: 'pending' | 'accepted' | 'expired';
  invitedBy: string;
  createdAt: string;
  expiresAt: string;
}

export interface Team {
  id: string;
  name: string;
  ownerId: string;
  plan: SubscriptionPlan;
  members: TeamMember[];
  settings: TeamSettings;
  createdAt: string;
}

export interface TeamMember {
  userId: string;
  role: 'admin' | 'member' | 'viewer';
  joinedAt: string;
  lastActiveAt: string;
}

export interface TeamSettings {
  allowGuestAccess: boolean;
  defaultRole: 'member' | 'viewer';
  workflowSharingEnabled: boolean;
}

// ==================== API RESPONSES ====================

export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

export interface PaginatedResponse<T = any> extends APIResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ==================== SUPPORT & FEEDBACK ====================

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  description: string;
  category: 'technical' | 'billing' | 'feature_request' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface UserFeedback {
  id: string;
  userId?: string;
  type: 'bug' | 'feature' | 'improvement' | 'compliment';
  rating: number; // 1-5
  message: string;
  page: string;
  userAgent: string;
  createdAt: string;
}

// ==================== INTEGRATION SPECIFIC TYPES ====================

// n8n specific types
export interface N8nWorkflow {
  nodes: N8nNode[];
  connections: Record<string, any>;
  settings: N8nSettings;
  active: boolean;
  name: string;
}

export interface N8nNode {
  id: string;
  name: string;
  type: string;
  position: [number, number];
  parameters: Record<string, any>;
  credentials?: Record<string, string>;
}

export interface N8nSettings {
  timezone: string;
  errorWorkflow?: string;
  callerPolicy?: string;
}

// Zapier specific types
export interface ZapierWorkflow {
  title: string;
  description: string;
  steps: ZapierStep[];
}

export interface ZapierStep {
  meta: {
    app: string;
    action: string;
  };
  params: Record<string, any>;
  filter?: ZapierFilter;
}

export interface ZapierFilter {
  conditions: Array<{
    field: string;
    operator: string;
    value: string;
  }>;
  logic: 'AND' | 'OR';
}

// Make (Integromat) specific types
export interface MakeScenario {
  modules: MakeModule[];
  connections: MakeConnection[];
  metadata: MakeMetadata;
}

export interface MakeModule {
  id: string;
  type: string;
  app: string;
  metadata: {
    label: string;
    position: [number, number];
  };
  parameters: Record<string, any>;
}

export interface MakeConnection {
  from: string;
  to: string;
  type: 'success' | 'error' | 'filter';
}

export interface MakeMetadata {
  version: string;
  scenario: {
    name: string;
    description: string;
  };
}

// Power Automate specific types
export interface PowerAutomateFlow {
  triggers: PowerAutomateTrigger[];
  actions: PowerAutomateAction[];
  connectionReferences: Record<string, PowerAutomateConnection>;
}

export interface PowerAutomateTrigger {
  type: string;
  connector: string;
  parameters: Record<string, any>;
  metadata: {
    operationMetadataId: string;
  };
}

export interface PowerAutomateAction {
  type: string;
  connector: string;
  parameters: Record<string, any>;
  runAfter?: Record<string, string[]>;
  metadata: {
    operationMetadataId: string;
  };
}

export interface PowerAutomateConnection {
  connectionName: string;
  id: string;
  api: {
    name: string;
  };
}

// ==================== ERROR HANDLING ====================

export interface APIError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
  requestId: string;
}

export interface ValidationError {
  field: string;
  message: string;
  value?: any;
}

// ==================== LEGACY TYPES (from original) ====================

export interface DemoResponse {
  message: string;
}
