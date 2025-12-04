import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Zap, 
  Crown, 
  Check, 
  X, 
  Star, 
  Clock, 
  Users, 
  BarChart3, 
  Shield,
  AlertTriangle,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/components/AuthProvider';
import { PricingTier, WorkflowPlatform } from '@shared/api';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  trigger?: 'primary_platform_limit' | 'secondary_platform_limit' | 'general';
  platform?: WorkflowPlatform;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'free',
    name: 'Developer',
    price: 0,
    interval: 'month',
    features: [
      '3 workflows/month on primary platform',
      '10 workflows/month on other platforms',
      'All platform support',
      'Community support',
      'Basic templates'
    ],
    stripePriceId: '',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 19,
    interval: 'month',
    features: [
      'Unlimited workflows on all platforms',
      'Priority support response',
      'Advanced workflow templates',
      'Team collaboration features',
      'Workflow version control',
      'API access',
      'Export to multiple formats'
    ],
    popular: true,
    stripePriceId: 'price_pro_monthly',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 149,
    interval: 'month',
    features: [
      'Everything in Pro',
      'Single Sign-On (SSO)',
      'Advanced audit logs',
      'Custom integrations',
      'Dedicated support manager',
      '99.99% uptime SLA',
      'On-premise deployment',
      'White-label options'
    ],
    stripePriceId: 'price_enterprise_monthly',
  },
];

export default function UpgradeModal({ isOpen, onClose, trigger = 'general', platform }: UpgradeModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'enterprise'>('pro');
  const [isProcessing, setIsProcessing] = useState(false);
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('month');
  const { user } = useAuth();

  const handleUpgrade = async (planId: 'pro' | 'enterprise') => {
    setIsProcessing(true);
    
    try {
      // Simulate Stripe checkout redirect
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In real implementation:
      // 1. Create Stripe checkout session
      // 2. Redirect to Stripe
      // 3. Handle webhook for successful payment
      // 4. Update user subscription
      
      console.log(`Upgrading to ${planId} plan`);
      
      // Mock successful upgrade
      alert(`Successfully upgraded to ${planId} plan! (This is a demo - no actual payment was processed)`);
      onClose();
      
    } catch (error) {
      console.error('Upgrade failed:', error);
      alert('Upgrade failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const getConversionContent = () => {
    const platformNames = {
      n8n: 'n8n',
      zapier: 'Zapier',
      make: 'Make',
      power_automate: 'Power Automate'
    };

    switch (trigger) {
      case 'primary_platform_limit':
        return {
          icon: <AlertTriangle className="w-8 h-8 text-orange-500" />,
          title: `🔥 You've hit your ${platform ? platformNames[platform] : ''} workflow limit!`,
          subtitle: "You're clearly getting value from FlowForge AI. Upgrade to Pro for unlimited workflows on your main platform.",
          urgency: "Don't let workflow limits slow down your productivity.",
          highlight: 'primary'
        };
      
      case 'secondary_platform_limit':
        return {
          icon: <Sparkles className="w-8 h-8 text-blue-500" />,
          title: `Try ${platform ? platformNames[platform] : ''} with unlimited workflows`,
          subtitle: "See why thousands of users switched to this platform for better automation.",
          urgency: "Compare platforms with unlimited Pro access.",
          highlight: 'comparison'
        };
      
      default:
        return {
          icon: <Crown className="w-8 h-8 text-purple-500" />,
          title: "Unlock unlimited workflow generation",
          subtitle: "Join 10,000+ Pro users who generate unlimited workflows across all platforms.",
          urgency: "Upgrade now to scale your automation.",
          highlight: 'general'
        };
    }
  };

  const conversionContent = getConversionContent();
  
  const calculateYearlyDiscount = (monthlyPrice: number) => {
    const yearlyPrice = monthlyPrice * 12 * 0.8; // 20% discount
    const savings = (monthlyPrice * 12) - yearlyPrice;
    return { yearlyPrice, savings };
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-center pb-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mx-auto mb-4"
          >
            {conversionContent.icon}
          </motion.div>
          
          <DialogTitle className="text-2xl font-bold">
            {conversionContent.title}
          </DialogTitle>
          
          <DialogDescription className="text-lg">
            {conversionContent.subtitle}
          </DialogDescription>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mt-4">
            <p className="text-orange-800 font-medium text-sm">
              ⚡ {conversionContent.urgency}
            </p>
          </div>
        </DialogHeader>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-6">
          <div className="bg-gray-100 rounded-lg p-1 flex">
            <button
              onClick={() => setBillingInterval('month')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingInterval === 'month' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingInterval('year')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors relative ${
                billingInterval === 'year' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <Badge className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-1.5 py-0.5">
                20% off
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Pro Plan */}
          <Card className={`relative transition-all duration-200 ${
            selectedPlan === 'pro' ? 'ring-2 ring-blue-500 scale-105' : 'hover:shadow-lg'
          }`}>
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-blue-600 text-white px-3 py-1">Most Popular</Badge>
            </div>
            
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl flex items-center justify-center">
                <Crown className="w-5 h-5 mr-2 text-blue-600" />
                Pro
              </CardTitle>
              
              <div className="text-center">
                {billingInterval === 'month' ? (
                  <div className="text-3xl font-bold">
                    $19<span className="text-lg font-normal text-gray-600">/month</span>
                  </div>
                ) : (
                  <div>
                    <div className="text-3xl font-bold">
                      $15<span className="text-lg font-normal text-gray-600">/month</span>
                    </div>
                    <div className="text-sm text-green-600">
                      Billed yearly ($180/year) • Save $48
                    </div>
                  </div>
                )}
              </div>
              
              <CardDescription>Perfect for serious automation</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {pricingTiers[1].features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                onClick={() => handleUpgrade('pro')}
                disabled={isProcessing}
              >
                {isProcessing && selectedPlan === 'pro' ? (
                  <>
                    <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                    Processing...
                  </>
                ) : (
                  'Upgrade to Pro'
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Enterprise Plan */}
          <Card className={`transition-all duration-200 ${
            selectedPlan === 'enterprise' ? 'ring-2 ring-purple-500 scale-105' : 'hover:shadow-lg'
          }`}>
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl flex items-center justify-center">
                <Building className="w-5 h-5 mr-2 text-purple-600" />
                Enterprise
              </CardTitle>
              
              <div className="text-center">
                {billingInterval === 'month' ? (
                  <div className="text-3xl font-bold">
                    $149<span className="text-lg font-normal text-gray-600">/month</span>
                  </div>
                ) : (
                  <div>
                    <div className="text-3xl font-bold">
                      $119<span className="text-lg font-normal text-gray-600">/month</span>
                    </div>
                    <div className="text-sm text-green-600">
                      Billed yearly ($1,428/year) • Save $360
                    </div>
                  </div>
                )}
              </div>
              
              <CardDescription>For teams and organizations</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {pricingTiers[2].features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm">
                    <Check className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                variant="outline"
                className="w-full border-purple-600 text-purple-600 hover:bg-purple-50"
                onClick={() => handleUpgrade('enterprise')}
                disabled={isProcessing}
              >
                {isProcessing && selectedPlan === 'enterprise' ? (
                  <>
                    <div className="animate-spin w-4 h-4 mr-2 border-2 border-purple-600 border-t-transparent rounded-full" />
                    Processing...
                  </>
                ) : (
                  'Contact Sales'
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Social Proof & Guarantees */}
        <div className="space-y-4">
          <Separator />
          
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <Users className="w-8 h-8 text-blue-600 mb-2" />
              <div className="font-bold text-lg">10,000+</div>
              <div className="text-sm text-gray-600">Pro Users</div>
            </div>
            <div className="flex flex-col items-center">
              <Star className="w-8 h-8 text-yellow-500 mb-2" />
              <div className="font-bold text-lg">4.9/5</div>
              <div className="text-sm text-gray-600">User Rating</div>
            </div>
            <div className="flex flex-col items-center">
              <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
              <div className="font-bold text-lg">300%</div>
              <div className="text-sm text-gray-600">Avg ROI</div>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center space-x-2 text-green-800">
              <Shield className="w-5 h-5" />
              <span className="font-medium">14-day money-back guarantee</span>
            </div>
            <p className="text-sm text-green-700 mt-1">
              Cancel anytime with full refund if not satisfied
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 pt-4">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="flex-1"
            disabled={isProcessing}
          >
            Maybe Later
          </Button>
          <Button 
            className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
            onClick={() => handleUpgrade('pro')}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                Processing...
              </>
            ) : (
              <>
                Start Free Trial
                <Zap className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        <p className="text-xs text-gray-500 text-center pt-2">
          Secure payment powered by Stripe • No setup fees • Cancel anytime
        </p>
      </DialogContent>
    </Dialog>
  );
}

// Hook for easy usage in components
export function useUpgradeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [trigger, setTrigger] = useState<'primary_platform_limit' | 'secondary_platform_limit' | 'general'>('general');
  const [platform, setPlatform] = useState<WorkflowPlatform | undefined>();

  const openModal = (
    triggerType: 'primary_platform_limit' | 'secondary_platform_limit' | 'general' = 'general',
    platformType?: WorkflowPlatform
  ) => {
    setTrigger(triggerType);
    setPlatform(platformType);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return {
    isOpen,
    trigger,
    platform,
    openModal,
    closeModal,
  };
}
