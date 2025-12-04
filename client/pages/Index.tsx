import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Zap, Target, Shield, Users, BarChart3, Plug2, Star, ArrowRight, Play, Clock, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Index() {
  const [visitorCount, setVisitorCount] = useState(47832);
  const [workflowCount, setWorkflowCount] = useState(2043891);
  
  // Simulate live counters for social proof
  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorCount(prev => prev + Math.floor(Math.random() * 3));
      setWorkflowCount(prev => prev + Math.floor(Math.random() * 5));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              FlowForge AI
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">Features</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#enterprise" className="text-gray-600 hover:text-gray-900 transition-colors">Enterprise</a>
            <Button variant="outline" size="sm">Sign In</Button>
            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
              Start Free
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-6xl">
          {/* Trust Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              <Star className="h-4 w-4 mr-1 text-yellow-500" />
              Trusted by {visitorCount.toLocaleString()}+ developers worldwide
            </Badge>
          </motion.div>

          {/* Main Headlines */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            The workflow automation platform{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              trusted by 50,000+ developers
            </span>
          </motion.h1>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed"
          >
            Transform any idea into production workflows in seconds. Generate automation for n8n, Zapier, Make, and Power Automate with AI.
          </motion.h2>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
          >
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-lg px-8 py-6 h-auto">
              Start building for free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto">
              <Play className="mr-2 h-5 w-5" />
              Watch 2-minute demo
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <p className="text-gray-500 mb-4">Trusted by developers at</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              {['Google', 'Microsoft', 'Shopify', 'Stripe', 'GitHub', 'Slack'].map((company) => (
                <div key={company} className="text-2xl font-semibold text-gray-400">
                  {company}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Interactive Demo Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-2xl border p-8 max-w-4xl mx-auto"
          >
            <div className="bg-gray-50 rounded-lg p-6 border">
              <div className="flex items-center mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span className="text-sm text-gray-500 ml-4">FlowForge AI - Workflow Generator</span>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 border">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Describe your workflow:
                  </label>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-left">
                    <span className="text-blue-800">
                      Send Slack notification when new GitHub issue is created with high priority label
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <select className="bg-white border rounded-lg px-3 py-2 text-sm">
                    <option>Generate for: n8n</option>
                  </select>
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600">
                    <Zap className="w-4 h-4 mr-1" />
                    Generate Workflow
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Metrics */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">{visitorCount.toLocaleString()}+</div>
              <div className="text-blue-100">Developers trust FlowForge</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{workflowCount.toLocaleString()}+</div>
              <div className="text-blue-100">Workflows generated</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Stop wasting hours building workflows manually
            </h2>
            <p className="text-xl text-gray-600">
              Transform your automation process from painful to powerful
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-800 flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Without FlowForge
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-red-500">❌</div>
                  <span className="text-red-700">Hours spent learning platform syntax</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-red-500">❌</div>
                  <span className="text-red-700">Trial and error workflow building</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-red-500">❌</div>
                  <span className="text-red-700">Debugging complex automation logic</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-red-500">❌</div>
                  <span className="text-red-700">Managing multiple platform differences</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800 flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  With FlowForge
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-green-500">✅</div>
                  <span className="text-green-700">30-second workflow generation</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-green-500">✅</div>
                  <span className="text-green-700">Production-ready code every time</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-green-500">��</div>
                  <span className="text-green-700">Works across all major platforms</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-5 h-5 mt-0.5 text-green-500">✅</div>
                  <span className="text-green-700">AI-optimized for performance</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything you need to scale automation
            </h2>
            <p className="text-xl text-gray-600">
              Built for developers, loved by businesses
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="w-10 h-10 text-blue-600 mb-2" />
                <CardTitle>Instant Generation</CardTitle>
                <CardDescription>
                  From idea to working workflow in under 30 seconds
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="w-10 h-10 text-green-600 mb-2" />
                <CardTitle>Multi-Platform</CardTitle>
                <CardDescription>
                  Deploy to n8n, Zapier, Make, and Power Automate
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="w-10 h-10 text-purple-600 mb-2" />
                <CardTitle>Enterprise Security</CardTitle>
                <CardDescription>
                  SOC 2 compliant with end-to-end encryption
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="w-10 h-10 text-orange-600 mb-2" />
                <CardTitle>Team Collaboration</CardTitle>
                <CardDescription>
                  Share workflows and collaborate in real-time
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="w-10 h-10 text-red-600 mb-2" />
                <CardTitle>Advanced Analytics</CardTitle>
                <CardDescription>
                  Track performance and optimize workflows
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Plug2 className="w-10 h-10 text-indigo-600 mb-2" />
                <CardTitle>API Access</CardTitle>
                <CardDescription>
                  Integrate FlowForge into your development pipeline
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple pricing that scales with you
            </h2>
            <p className="text-xl text-gray-600">
              Start free, upgrade when you're ready to scale
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Developer</CardTitle>
                <div className="text-3xl font-bold">Free</div>
                <CardDescription>Perfect for getting started</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">3 workflows/month on your main platform</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">10 workflows/month on other platforms</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">All platforms supported</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Community support</span>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Start for free
                </Button>
              </CardContent>
            </Card>

            {/* Pro Tier - Most Popular */}
            <Card className="relative border-blue-500 border-2 scale-105">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-blue-600 text-white px-3 py-1">Most Popular</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Pro</CardTitle>
                <div className="text-3xl font-bold">$19<span className="text-lg font-normal text-gray-600">/month</span></div>
                <CardDescription>For serious automation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium">Unlimited workflows</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">All platforms</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Priority support</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Advanced templates</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Team collaboration</span>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                  Start free trial
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Tier */}
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-xl">Enterprise</CardTitle>
                <div className="text-3xl font-bold">$149<span className="text-lg font-normal text-gray-600">/month</span></div>
                <CardDescription>For teams and organizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Everything in Pro</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">SSO integration</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Audit logs</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Custom integrations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm">Dedicated support</span>
                  </div>
                </div>
                <Button className="w-full" variant="outline">
                  Contact sales
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600">
              14-day money-back guarantee • No credit card required for free tier
            </p>
          </div>
        </div>
      </section>

      {/* Enterprise Section */}
      <section id="enterprise" className="py-20 px-4 bg-gray-900 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Trusted by enterprise teams worldwide
            </h2>
            <p className="text-xl text-gray-300">
              Scale automation across your entire organization
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <Shield className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Single Sign-On</h3>
              <p className="text-gray-300 text-sm">SAML, OAuth, Active Directory integration</p>
            </div>
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Advanced Security</h3>
              <p className="text-gray-300 text-sm">SOC 2, HIPAA, GDPR compliant</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Dedicated Support</h3>
              <p className="text-gray-300 text-sm">24/7 support with dedicated success manager</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Custom Deployment</h3>
              <p className="text-gray-300 text-sm">On-premise, private cloud, or hybrid</p>
            </div>
          </div>

          <div className="text-center">
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
              Schedule enterprise demo
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold mb-4">
            Ready to 10x your automation workflow?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join 50,000+ developers who've already transformed their automation process
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6 h-auto">
            Start building for free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="mt-4 text-blue-100">
            14-day money-back guarantee • No credit card required
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">FlowForge AI</span>
              </div>
              <p className="text-gray-400">
                The future of workflow automation, powered by AI.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FlowForge AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
