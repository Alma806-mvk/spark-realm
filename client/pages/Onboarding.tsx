import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Zap, CheckCircle, Clock, ArrowRight, Target, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/components/AuthProvider';
import { WorkflowPlatform } from '@shared/api';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  component: React.ComponentType<any>;
}

interface PlatformOption {
  id: WorkflowPlatform;
  name: string;
  description: string;
  logo: string;
  popularity: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  color: string;
}

const platforms: PlatformOption[] = [
  {
    id: 'n8n',
    name: 'n8n',
    description: 'Open-source workflow automation with visual editor',
    logo: '🔄',
    popularity: 85,
    difficulty: 'Intermediate',
    color: 'bg-purple-100 border-purple-300 text-purple-800',
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Popular no-code automation platform',
    logo: '⚡',
    popularity: 95,
    difficulty: 'Beginner',
    color: 'bg-orange-100 border-orange-300 text-orange-800',
  },
  {
    id: 'make',
    name: 'Make',
    description: 'Visual workflow builder (formerly Integromat)',
    logo: '🎯',
    popularity: 78,
    difficulty: 'Intermediate',
    color: 'bg-blue-100 border-blue-300 text-blue-800',
  },
  {
    id: 'power_automate',
    name: 'Power Automate',
    description: 'Microsoft\'s enterprise automation solution',
    logo: '🏢',
    popularity: 70,
    difficulty: 'Advanced',
    color: 'bg-green-100 border-green-300 text-green-800',
  },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState<WorkflowPlatform | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const steps: OnboardingStep[] = [
    {
      id: 'welcome',
      title: 'Welcome to FlowForge AI!',
      description: 'Let\'s get you set up to revolutionize your workflow automation',
      component: WelcomeStep,
    },
    {
      id: 'platform',
      title: 'Choose Your Primary Platform',
      description: 'This helps us personalize your experience and show relevant features',
      component: PlatformSelectionStep,
    },
    {
      id: 'limits',
      title: 'Your Account is Ready!',
      description: 'Here are your monthly workflow allowances',
      component: UsageLimitsStep,
    },
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const completeOnboarding = async () => {
    if (!selectedPlatform) return;

    setIsLoading(true);
    try {
      await updateUser({
        primaryPlatform: selectedPlatform,
        onboardingCompleted: true,
      });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      console.error('Failed to complete onboarding:', error);
    } finally {
      setIsLoading(false);
    }
  };

  function WelcomeStep() {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to FlowForge AI! 🚀
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            You're about to join 50,000+ developers who've revolutionized their automation workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex flex-col items-center p-4 bg-green-50 rounded-lg border border-green-200">
            <Zap className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-semibold text-green-800">Generate workflows in 30 seconds</h3>
          </div>
          <div className="flex flex-col items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <Clock className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-semibold text-blue-800">Save 20+ hours per month</h3>
          </div>
          <div className="flex flex-col items-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <Target className="w-8 h-8 text-purple-600 mb-2" />
            <h3 className="font-semibold text-purple-800">Works with all major platforms</h3>
          </div>
        </div>

        <Button size="lg" onClick={nextStep} className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
          Let's get started
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </motion.div>
    );
  }

  function PlatformSelectionStep() {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Which automation platform do you primarily use?
          </h2>
          <p className="text-gray-600">
            This helps us personalize your experience and show you the most relevant features.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {platforms.map((platform) => (
            <motion.div
              key={platform.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                  selectedPlatform === platform.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedPlatform(platform.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{platform.logo}</div>
                      <div>
                        <CardTitle className="text-lg">{platform.name}</CardTitle>
                        <CardDescription className="text-sm">{platform.description}</CardDescription>
                      </div>
                    </div>
                    {selectedPlatform === platform.id && (
                      <CheckCircle className="w-6 h-6 text-blue-600" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm">
                    <Badge variant="secondary" className={platform.color}>
                      {platform.difficulty}
                    </Badge>
                    <span className="text-gray-600">{platform.popularity}% popularity</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          
          {/* Exploring Option */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="md:col-span-2"
          >
            <Card 
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                selectedPlatform === 'exploring' ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
              }`}
              onClick={() => setSelectedPlatform('n8n' as WorkflowPlatform)} // Default to n8n for exploring
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">🔍</div>
                    <div>
                      <CardTitle className="text-lg">I'm exploring different options</CardTitle>
                      <CardDescription className="text-sm">Not sure which platform to use? We'll help you decide!</CardDescription>
                    </div>
                  </div>
                  {selectedPlatform === 'exploring' && (
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Badge variant="outline" className="bg-gray-100 border-gray-300 text-gray-700">
                  Recommended for beginners
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="flex justify-center">
          <Button 
            size="lg" 
            onClick={nextStep}
            disabled={!selectedPlatform}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          >
            Continue
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </motion.div>
    );
  }

  function UsageLimitsStep() {
    const limits = calculateUsageLimits(selectedPlatform!);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your FlowForge AI account is ready! 🎉
          </h2>
          <p className="text-gray-600">
            Here are your monthly workflow allowances:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {Object.entries(limits).map(([platform, limit]) => {
            const platformInfo = platforms.find(p => p.id === platform);
            const isPrimary = platform === selectedPlatform;
            
            return (
              <Card key={platform} className={`${isPrimary ? 'ring-2 ring-orange-300 bg-orange-50' : 'bg-green-50'}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">{platformInfo?.logo}</span>
                      <CardTitle className="text-lg">{platformInfo?.name}</CardTitle>
                    </div>
                    {isPrimary && (
                      <Badge variant="secondary" className="bg-orange-200 text-orange-800">
                        Primary
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${isPrimary ? 'text-orange-700' : 'text-green-700'}`}>
                      {limit}
                    </div>
                    <div className={`text-sm ${isPrimary ? 'text-orange-600' : 'text-green-600'}`}>
                      workflows/month
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* The Psychological Hook */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-6 text-white text-center max-w-2xl mx-auto">
          <h3 className="text-lg font-semibold mb-2 flex items-center justify-center">
            <Sparkles className="w-5 h-5 mr-2" />
            Want unlimited workflows?
          </h3>
          <p className="text-blue-100 mb-4">
            Upgrade to Pro for unlimited workflows on all platforms
          </p>
          <Button 
            variant="secondary" 
            className="bg-white text-blue-600 hover:bg-gray-100"
          >
            See Pro features
          </Button>
        </div>

        <div className="flex justify-center">
          <Button 
            size="lg" 
            onClick={completeOnboarding}
            disabled={isLoading}
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
          >
            {isLoading ? 'Setting up...' : 'Start generating workflows'}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </motion.div>
    );
  }

  const calculateUsageLimits = (primaryPlatform: WorkflowPlatform) => {
    const allPlatforms: WorkflowPlatform[] = ['n8n', 'zapier', 'make', 'power_automate'];
    const limits: Record<WorkflowPlatform, number> = {} as Record<WorkflowPlatform, number>;
    
    allPlatforms.forEach(platform => {
      if (platform === primaryPlatform) {
        limits[platform] = 3; // Primary platform gets LESS (the psychological trigger)
      } else {
        limits[platform] = 10; // Other platforms get MORE (the hook)
      }
    });
    
    return limits;
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              FlowForge AI
            </span>
          </div>
          <div className="text-sm text-gray-600">
            Step {currentStep + 1} of {steps.length}
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-2">
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {steps[currentStep].title}
          </h1>
          <p className="text-gray-600">
            {steps[currentStep].description}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <CurrentStepComponent key={currentStep} />
        </AnimatePresence>
      </main>
    </div>
  );
}
