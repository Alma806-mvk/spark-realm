import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Zap, 
  Settings, 
  User, 
  LogOut, 
  Sparkles, 
  Clock, 
  Code, 
  Download, 
  Copy,
  TrendingUp,
  Crown,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/components/AuthProvider';
import { useUsage, trackWorkflowGeneration, trackConversionTrigger } from '@/components/UsageTracker';
import UpgradeModal, { useUpgradeModal } from '@/components/UpgradeModal';
import { WorkflowPlatform, GeneratedWorkflow, UsageInfo } from '@shared/api';

interface UsageMeterProps {
  platform: WorkflowPlatform;
  used: number;
  limit: number;
  isPrimary: boolean;
}

function UsageMeter({ platform, used, limit, isPrimary }: UsageMeterProps) {
  const { getUsagePercentage, isNearLimit: checkNearLimit, isAtLimit: checkAtLimit } = useUsage();
  const percentage = getUsagePercentage(platform);
  const isNearLimit = checkNearLimit(platform);
  const isAtLimit = checkAtLimit(platform);

  const platformNames = {
    n8n: 'n8n',
    zapier: 'Zapier',
    make: 'Make',
    power_automate: 'Power Automate'
  };

  const platformIcons = {
    n8n: '🔄',
    zapier: '⚡',
    make: '🎯',
    power_automate: '🏢'
  };

  return (
    <Card className={`${isPrimary ? 'ring-2 ring-orange-200 bg-orange-50' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{platformIcons[platform]}</span>
            <div>
              <CardTitle className="text-sm">{platformNames[platform]}</CardTitle>
              {isPrimary && (
                <Badge variant="secondary" className="bg-orange-200 text-orange-800 text-xs">
                  Primary
                </Badge>
              )}
            </div>
          </div>
          <div className={`text-right ${isAtLimit ? 'text-red-600' : isNearLimit ? 'text-orange-600' : 'text-gray-600'}`}>
            <div className="text-lg font-bold">{used}/{limit}</div>
            <div className="text-xs">workflows</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Progress 
          value={percentage} 
          className={`h-2 ${isAtLimit ? '[&>div]:bg-red-500' : isNearLimit ? '[&>div]:bg-orange-500' : '[&>div]:bg-green-500'}`}
        />
        {isAtLimit && (
          <p className="text-xs text-red-600 mt-1">Limit reached</p>
        )}
        {isNearLimit && !isAtLimit && (
          <p className="text-xs text-orange-600 mt-1">Almost at limit</p>
        )}
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const { usage, checkUsageLimit, incrementUsage, isAtLimit, isNearLimit, getUsagePercentage } = useUsage();
  const { isOpen, trigger, platform, openModal, closeModal } = useUpgradeModal();
  const [workflowInput, setWorkflowInput] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<WorkflowPlatform>('n8n');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedWorkflow, setGeneratedWorkflow] = useState<GeneratedWorkflow | null>(null);

  const handleGenerate = async () => {
    if (!workflowInput.trim() || !usage) return;

    const limitCheck = await checkUsageLimit(selectedPlatform);
    if (!limitCheck.allowed) {
      // Track conversion trigger
      trackConversionTrigger(
        limitCheck.reason as 'primary_platform_limit' | 'secondary_platform_limit',
        selectedPlatform,
        user?.uid || ''
      );

      openModal(limitCheck.reason as any, selectedPlatform);
      return;
    }

    setIsGenerating(true);
    
    try {
      // Simulate workflow generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockWorkflow: GeneratedWorkflow = {
        id: `workflow_${Date.now()}`,
        title: `Generated ${selectedPlatform} Workflow`,
        description: workflowInput,
        platform: selectedPlatform,
        code: JSON.stringify({
          name: `Generated workflow for: ${workflowInput}`,
          nodes: [
            {
              id: 'trigger',
              name: 'Trigger',
              type: 'webhook',
              position: [100, 100],
              parameters: {}
            },
            {
              id: 'process',
              name: 'Process Data',
              type: 'function',
              position: [300, 100],
              parameters: {
                functionCode: '// Generated code for your workflow\nreturn items;'
              }
            }
          ],
          connections: {
            'trigger': {
              'main': [
                [{ 'node': 'process', 'type': 'main', 'index': 0 }]
              ]
            }
          }
        }, null, 2),
        metadata: {
          nodesCount: 2,
          complexity: 'simple',
          estimatedExecutionTime: 30,
          tags: ['generated', 'ai'],
          version: '1.0'
        },
        createdAt: new Date().toISOString()
      };

      setGeneratedWorkflow(mockWorkflow);

      // Update usage tracking
      await incrementUsage(selectedPlatform);

      // Track successful generation
      trackWorkflowGeneration(selectedPlatform, true, {
        complexity: mockWorkflow.metadata.complexity,
        nodeCount: mockWorkflow.metadata.nodesCount,
        inputLength: workflowInput.length,
      });

    } catch (error) {
      console.error('Workflow generation failed:', error);

      // Track failed generation
      trackWorkflowGeneration(selectedPlatform, false, {
        error: error instanceof Error ? error.message : 'Unknown error',
        inputLength: workflowInput.length,
      });
    } finally {
      setIsGenerating(false);
    }
  };


  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const downloadWorkflow = (workflow: GeneratedWorkflow) => {
    const blob = new Blob([workflow.code], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${workflow.platform}-workflow-${workflow.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!user || !usage) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              FlowForge AI
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {user.plan === 'free' && (
              <Button
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                onClick={() => openModal('general')}
              >
                <Crown className="w-4 h-4 mr-1" />
                Upgrade to Pro
              </Button>
            )}
            
            <div className="flex items-center space-x-2">
              <img 
                src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email)}`}
                alt={user.displayName || user.email}
                className="w-8 h-8 rounded-full"
              />
              <span className="text-sm font-medium">{user.displayName}</span>
            </div>
            
            <Button variant="ghost" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Workflow Generator */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-blue-600" />
                  Generate your next workflow
                </CardTitle>
                <CardDescription>
                  Describe your automation idea in plain English, and we'll generate production-ready code.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Describe your workflow:</label>
                  <Textarea
                    placeholder="Example: Send Slack notification when new GitHub issue is created with high priority label"
                    value={workflowInput}
                    onChange={(e) => setWorkflowInput(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <label className="text-sm font-medium">Generate for platform:</label>
                    <Select value={selectedPlatform} onValueChange={(value: WorkflowPlatform) => setSelectedPlatform(value)}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="n8n">🔄 n8n</SelectItem>
                        <SelectItem value="zapier">⚡ Zapier</SelectItem>
                        <SelectItem value="make">🎯 Make</SelectItem>
                        <SelectItem value="power_automate">🏢 Power Automate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    size="lg"
                    onClick={handleGenerate}
                    disabled={isGenerating || !workflowInput.trim()}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 mr-2" />
                        Generate Workflow
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Generated Workflow Result */}
            {generatedWorkflow && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <Code className="w-5 h-5 mr-2 text-green-600" />
                          Generated Workflow
                        </CardTitle>
                        <CardDescription>{generatedWorkflow.description}</CardDescription>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {generatedWorkflow.metadata.complexity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <div className="font-bold text-lg">{generatedWorkflow.metadata.nodesCount}</div>
                        <div className="text-gray-600">Nodes</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-lg">{generatedWorkflow.metadata.estimatedExecutionTime}s</div>
                        <div className="text-gray-600">Est. Runtime</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-lg">{generatedWorkflow.platform}</div>
                        <div className="text-gray-600">Platform</div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium">Generated Code:</label>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => copyToClipboard(generatedWorkflow.code)}
                          >
                            <Copy className="w-4 h-4 mr-1" />
                            Copy
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => downloadWorkflow(generatedWorkflow)}
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                      <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-xs overflow-auto max-h-64">
                        {generatedWorkflow.code}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Usage Display */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">This month's usage</CardTitle>
                <CardDescription>
                  Resets on {new Date(usage.resetDate).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  {Object.entries(usage.usage).map(([platform, used]) => (
                    <UsageMeter
                      key={platform}
                      platform={platform as WorkflowPlatform}
                      used={used}
                      limit={usage.limits[platform as WorkflowPlatform]}
                      isPrimary={platform === user.primaryPlatform}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upgrade Prompt */}
            {user.plan === 'free' && (
              <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Crown className="w-5 h-5 mr-2 text-purple-600" />
                    Unlock unlimited workflows
                  </CardTitle>
                  <CardDescription>
                    Generate unlimited workflows on all platforms with Pro.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm mb-4">
                    <li className="flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-green-600" />
                      Unlimited workflow generation
                    </li>
                    <li className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-green-600" />
                      Priority support
                    </li>
                    <li className="flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2 text-green-600" />
                      Advanced templates
                    </li>
                  </ul>
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                    onClick={() => openModal('general')}
                  >
                    Upgrade to Pro - $19/month
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Workflows Generated</span>
                  <span className="font-bold">
                    {Object.values(usage.usage).reduce((acc, curr) => acc + curr, 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Favorite Platform</span>
                  <span className="font-bold capitalize">{user.primaryPlatform}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Member Since</span>
                  <span className="font-bold">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      <UpgradeModal
        isOpen={isOpen}
        onClose={closeModal}
        trigger={trigger}
        platform={platform}
      />
    </div>
  );
}
