import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Zap, 
  Shield, 
  Users, 
  BarChart3, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  Building,
  Lock,
  Headphones,
  Globe,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import { EnterpriseLeadCapture } from '@shared/api';

export default function Enterprise() {
  const [formData, setFormData] = useState<EnterpriseLeadCapture>({
    company: '',
    email: '',
    role: '',
    companySize: '50-200',
    useCase: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field: keyof EnterpriseLeadCapture, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // TODO: Send to actual API
      console.log('Enterprise lead captured:', formData);
      
      setSubmitted(true);
    } catch (err: any) {
      setError('Failed to submit demo request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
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
          </div>
        </header>

        <div className="container mx-auto px-4 py-20 text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-8"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Thank you for your interest!
            </h1>
            
            <p className="text-gray-600 mb-6">
              We've received your enterprise demo request. Our team will contact you within 24 hours to schedule a personalized demonstration.
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">What happens next?</h3>
              <ul className="text-sm text-blue-700 space-y-1 text-left">
                <li>• We'll review your specific automation needs</li>
                <li>• Schedule a personalized 30-minute demo</li>
                <li>• Provide a custom pricing proposal</li>
                <li>• Discuss implementation timeline</li>
              </ul>
            </div>
            
            <Button onClick={() => window.location.href = '/'} className="bg-blue-600 hover:bg-blue-700">
              Return to Homepage
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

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
          <a href="/" className="text-blue-600 hover:text-blue-800">Back to Home</a>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Enterprise Benefits */}
          <div className="space-y-8">
            <div>
              <Badge className="mb-4 bg-blue-100 text-blue-800">Enterprise Solution</Badge>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Scale workflow automation across your entire organization
              </h1>
              <p className="text-xl text-gray-600">
                Join enterprise teams worldwide who trust FlowForge AI to power their automation initiatives.
              </p>
            </div>

            {/* Enterprise Features */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-none shadow-lg">
                <CardHeader className="pb-3">
                  <Shield className="w-10 h-10 text-blue-600 mb-2" />
                  <CardTitle className="text-lg">Enterprise Security</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• SOC 2 Type II compliance</li>
                    <li>• Single Sign-On (SSO)</li>
                    <li>• Advanced audit logs</li>
                    <li>• End-to-end encryption</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-3">
                  <Users className="w-10 h-10 text-green-600 mb-2" />
                  <CardTitle className="text-lg">Team Management</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Unlimited team members</li>
                    <li>• Role-based permissions</li>
                    <li>• Workflow sharing</li>
                    <li>• Centralized billing</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-3">
                  <Headphones className="w-10 h-10 text-purple-600 mb-2" />
                  <CardTitle className="text-lg">Premium Support</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 24/7 priority support</li>
                    <li>• Dedicated success manager</li>
                    <li>• Custom training sessions</li>
                    <li>• 99.99% uptime SLA</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader className="pb-3">
                  <Globe className="w-10 h-10 text-orange-600 mb-2" />
                  <CardTitle className="text-lg">Custom Deployment</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• On-premise installation</li>
                    <li>• Private cloud hosting</li>
                    <li>• Custom integrations</li>
                    <li>• White-label options</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* ROI Calculator */}
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Expected ROI for Enterprise Customers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-green-600">300%</div>
                    <div className="text-sm text-gray-600">Average ROI</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-600">40hrs</div>
                    <div className="text-sm text-gray-600">Saved per week</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">90%</div>
                    <div className="text-sm text-gray-600">Faster deployment</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Demo Request Form */}
          <Card className="shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl">Schedule Your Enterprise Demo</CardTitle>
              <CardDescription>
                See FlowForge AI in action for your specific automation needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      placeholder="Acme Corporation"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="name@company.com"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Your Role *</Label>
                    <Input
                      id="role"
                      value={formData.role}
                      onChange={(e) => handleInputChange('role', e.target.value)}
                      placeholder="CTO, Director of Operations, etc."
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="companySize">Company Size *</Label>
                    <Select 
                      value={formData.companySize} 
                      onValueChange={(value) => handleInputChange('companySize', value)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50-200">50-200 employees</SelectItem>
                        <SelectItem value="200-1000">200-1,000 employees</SelectItem>
                        <SelectItem value="1000+">1,000+ employees</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+1 (555) 123-4567"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="useCase">Describe Your Automation Needs *</Label>
                  <Textarea
                    id="useCase"
                    value={formData.useCase}
                    onChange={(e) => handleInputChange('useCase', e.target.value)}
                    placeholder="Tell us about your current automation challenges, team size, and what you're hoping to achieve with FlowForge AI..."
                    rows={4}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <Separator />

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-800 mb-2">What you'll get in your demo:</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Live workflow generation for your use case
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Enterprise security and compliance walkthrough
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Team collaboration features demonstration
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Custom pricing proposal
                    </li>
                  </ul>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full" />
                      Scheduling Demo...
                    </>
                  ) : (
                    <>
                      Schedule Enterprise Demo
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By submitting this form, you agree to our Terms of Service and Privacy Policy. 
                  We'll contact you within 24 hours to schedule your demo.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
