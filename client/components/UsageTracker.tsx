import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { UsageInfo, WorkflowPlatform, UsageLimitResponse } from '@shared/api';
import { useAuth } from './AuthProvider';

interface UsageContextType {
  usage: UsageInfo | null;
  loading: boolean;
  checkUsageLimit: (platform: WorkflowPlatform) => Promise<UsageLimitResponse>;
  incrementUsage: (platform: WorkflowPlatform) => Promise<void>;
  refreshUsage: () => Promise<void>;
  getUsagePercentage: (platform: WorkflowPlatform) => number;
  isNearLimit: (platform: WorkflowPlatform) => boolean;
  isAtLimit: (platform: WorkflowPlatform) => boolean;
}

const UsageContext = createContext<UsageContextType | null>(null);

interface UsageProviderProps {
  children: ReactNode;
}

export function UsageProvider({ children }: UsageProviderProps) {
  const [usage, setUsage] = useState<UsageInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Initialize usage data
  useEffect(() => {
    if (user) {
      fetchUsage();
    }
  }, [user]);

  const fetchUsage = async () => {
    if (!user) return;

    try {
      const response = await fetch('/api/usage', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('flowforge_token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUsage(data.data);
      } else {
        // If API fails, create mock usage data
        createMockUsage();
      }
    } catch (error) {
      console.error('Failed to fetch usage:', error);
      createMockUsage();
    } finally {
      setLoading(false);
    }
  };

  const createMockUsage = () => {
    if (!user) return;

    const mockUsage: UsageInfo = {
      userId: user.uid,
      currentPeriod: {
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      },
      limits: calculateUsageLimits(user.primaryPlatform, user.plan),
      usage: {
        n8n: user.primaryPlatform === 'n8n' ? 2 : Math.floor(Math.random() * 5),
        zapier: user.primaryPlatform === 'zapier' ? 2 : Math.floor(Math.random() * 8),
        make: user.primaryPlatform === 'make' ? 2 : Math.floor(Math.random() * 6),
        power_automate: user.primaryPlatform === 'power_automate' ? 2 : Math.floor(Math.random() * 4),
      },
      resetDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    };

    setUsage(mockUsage);
  };

  const calculateUsageLimits = (primaryPlatform: WorkflowPlatform, plan: string) => {
    if (plan === 'pro' || plan === 'enterprise') {
      // Unlimited for paid plans
      return {
        n8n: 999999,
        zapier: 999999,
        make: 999999,
        power_automate: 999999,
      };
    }

    // Free tier limits (psychological strategy)
    const allPlatforms: WorkflowPlatform[] = ['n8n', 'zapier', 'make', 'power_automate'];
    const limits: Record<WorkflowPlatform, number> = {} as Record<WorkflowPlatform, number>;
    
    allPlatforms.forEach(platform => {
      if (platform === primaryPlatform) {
        limits[platform] = 3; // Primary platform gets LESS (conversion trigger)
      } else {
        limits[platform] = 10; // Other platforms get MORE (hook)
      }
    });
    
    return limits;
  };

  const checkUsageLimit = async (platform: WorkflowPlatform): Promise<UsageLimitResponse> => {
    if (!usage || !user) {
      return {
        allowed: false,
        reason: 'rate_limit',
        message: 'Usage data not available',
      };
    }

    const used = usage.usage[platform] || 0;
    const limit = usage.limits[platform] || 0;

    // Pro/Enterprise users get unlimited
    if (user.plan === 'pro' || user.plan === 'enterprise') {
      return {
        allowed: true,
        remaining: 999999,
      };
    }

    if (used >= limit) {
      const reason = platform === user.primaryPlatform ? 'primary_platform_limit' : 'secondary_platform_limit';
      
      return {
        allowed: false,
        reason,
        message: `You've used all ${limit} ${platform} workflows this month. Upgrade for unlimited access!`,
        willTriggerConversion: true,
      };
    }

    return {
      allowed: true,
      remaining: limit - used,
      willTriggerConversion: (limit - used) <= 1, // Trigger conversion when close to limit
    };
  };

  const incrementUsage = async (platform: WorkflowPlatform) => {
    if (!usage) return;

    // Optimistically update usage
    const newUsage = {
      ...usage,
      usage: {
        ...usage.usage,
        [platform]: (usage.usage[platform] || 0) + 1,
      },
    };

    setUsage(newUsage);

    // TODO: Send to API
    try {
      await fetch('/api/usage/increment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('flowforge_token')}`,
        },
        body: JSON.stringify({ platform }),
      });
    } catch (error) {
      console.error('Failed to increment usage:', error);
      // Revert on error
      setUsage(usage);
    }
  };

  const refreshUsage = async () => {
    setLoading(true);
    await fetchUsage();
  };

  const getUsagePercentage = (platform: WorkflowPlatform): number => {
    if (!usage) return 0;
    
    const used = usage.usage[platform] || 0;
    const limit = usage.limits[platform] || 0;
    
    if (limit === 0) return 0;
    if (limit >= 999999) return 0; // Unlimited
    
    return Math.min((used / limit) * 100, 100);
  };

  const isNearLimit = (platform: WorkflowPlatform): boolean => {
    return getUsagePercentage(platform) >= 80;
  };

  const isAtLimit = (platform: WorkflowPlatform): boolean => {
    if (!usage || !user) return false;
    
    // Pro/Enterprise never at limit
    if (user.plan === 'pro' || user.plan === 'enterprise') return false;
    
    const used = usage.usage[platform] || 0;
    const limit = usage.limits[platform] || 0;
    
    return used >= limit;
  };

  const value: UsageContextType = {
    usage,
    loading,
    checkUsageLimit,
    incrementUsage,
    refreshUsage,
    getUsagePercentage,
    isNearLimit,
    isAtLimit,
  };

  return (
    <UsageContext.Provider value={value}>
      {children}
    </UsageContext.Provider>
  );
}

export function useUsage(): UsageContextType {
  const context = useContext(UsageContext);
  if (!context) {
    throw new Error('useUsage must be used within a UsageProvider');
  }
  return context;
}

// Analytics and tracking functions
export function trackWorkflowGeneration(platform: WorkflowPlatform, success: boolean, metadata?: any) {
  // In real app, send to analytics service (Mixpanel, Google Analytics, etc.)
  const event = {
    event: 'workflow_generated',
    platform,
    success,
    timestamp: new Date().toISOString(),
    ...metadata,
  };
  
  console.log('Analytics Event:', event);
  
  // TODO: Send to analytics service
  // mixpanel.track('workflow_generated', event);
}

export function trackConversionTrigger(
  reason: 'primary_platform_limit' | 'secondary_platform_limit',
  platform: WorkflowPlatform,
  userId: string
) {
  const event = {
    event: 'conversion_trigger',
    reason,
    platform,
    userId,
    timestamp: new Date().toISOString(),
  };
  
  console.log('Conversion Trigger:', event);
  
  // TODO: Send to analytics service for conversion optimization
  // mixpanel.track('conversion_trigger', event);
}

export function trackUpgradeAttempt(plan: 'pro' | 'enterprise', trigger?: string) {
  const event = {
    event: 'upgrade_attempt',
    plan,
    trigger,
    timestamp: new Date().toISOString(),
  };
  
  console.log('Upgrade Attempt:', event);
  
  // TODO: Send to analytics service
  // mixpanel.track('upgrade_attempt', event);
}

// Utility function to format usage display
export function formatUsageDisplay(used: number, limit: number): string {
  if (limit >= 999999) return 'Unlimited';
  return `${used}/${limit}`;
}

// Utility function to get time until reset
export function getTimeUntilReset(resetDate: string): string {
  const now = new Date();
  const reset = new Date(resetDate);
  const diff = reset.getTime() - now.getTime();
  
  if (diff <= 0) return 'Resetting soon';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  if (days > 0) {
    return `Resets in ${days} day${days > 1 ? 's' : ''}`;
  } else if (hours > 0) {
    return `Resets in ${hours} hour${hours > 1 ? 's' : ''}`;
  } else {
    return 'Resets in less than 1 hour';
  }
}

// Component for displaying usage status
interface UsageStatusProps {
  platform: WorkflowPlatform;
  className?: string;
}

export function UsageStatus({ platform, className = '' }: UsageStatusProps) {
  const { usage, isNearLimit, isAtLimit, getUsagePercentage } = useUsage();
  
  if (!usage) return null;
  
  const used = usage.usage[platform] || 0;
  const limit = usage.limits[platform] || 0;
  const percentage = getUsagePercentage(platform);
  
  const getStatusColor = () => {
    if (isAtLimit(platform)) return 'text-red-600';
    if (isNearLimit(platform)) return 'text-orange-600';
    return 'text-green-600';
  };
  
  const getStatusText = () => {
    if (isAtLimit(platform)) return 'Limit reached';
    if (isNearLimit(platform)) return 'Near limit';
    return 'Available';
  };
  
  return (
    <div className={`text-sm ${getStatusColor()} ${className}`}>
      <div className="font-medium">
        {formatUsageDisplay(used, limit)}
      </div>
      <div className="text-xs opacity-75">
        {getStatusText()}
      </div>
    </div>
  );
}
