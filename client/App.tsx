import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/components/AuthProvider";
import { UsageProvider } from "@/components/UsageTracker";

// Pages
import Index from "./pages/Index";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/signin" replace />;
  }
  
  if (!user.onboardingCompleted) {
    return <Navigate to="/onboarding" replace />;
  }
  
  return <>{children}</>;
}

// Public Route Component (redirects if already authenticated)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (user) {
    if (!user.onboardingCompleted) {
      return <Navigate to="/onboarding" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
}

// Onboarding Route Component
function OnboardingRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/signin" replace />;
  }
  
  if (user.onboardingCompleted) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Index />} />
      
      {/* Authentication routes */}
      <Route path="/signin" element={
        <PublicRoute>
          <SignIn />
        </PublicRoute>
      } />
      <Route path="/signup" element={
        <PublicRoute>
          <SignUp />
        </PublicRoute>
      } />
      
      {/* Onboarding route */}
      <Route path="/onboarding" element={
        <OnboardingRoute>
          <Onboarding />
        </OnboardingRoute>
      } />
      
      {/* Protected routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      
      {/* Placeholder routes for future features */}
      <Route path="/workflows" element={
        <ProtectedRoute>
          <PlaceholderPage title="My Workflows" description="View and manage your generated workflows" />
        </ProtectedRoute>
      } />
      
      <Route path="/templates" element={
        <ProtectedRoute>
          <PlaceholderPage title="Workflow Templates" description="Browse pre-built workflow templates" />
        </ProtectedRoute>
      } />
      
      <Route path="/team" element={
        <ProtectedRoute>
          <PlaceholderPage title="Team Management" description="Manage your team and collaboration settings" />
        </ProtectedRoute>
      } />
      
      <Route path="/settings" element={
        <ProtectedRoute>
          <PlaceholderPage title="Account Settings" description="Manage your account preferences and billing" />
        </ProtectedRoute>
      } />
      
      <Route path="/billing" element={
        <ProtectedRoute>
          <PlaceholderPage title="Billing & Subscription" description="Manage your subscription and payment methods" />
        </ProtectedRoute>
      } />
      
      <Route path="/enterprise" element={
        <ProtectedRoute>
          <PlaceholderPage title="Enterprise Features" description="Advanced features for enterprise customers" />
        </ProtectedRoute>
      } />
      
      {/* Legal pages */}
      <Route path="/terms" element={<LegalPage type="terms" />} />
      <Route path="/privacy" element={<LegalPage type="privacy" />} />
      
      {/* 404 catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

// Placeholder component for future pages
function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              FlowForge AI
            </span>
          </div>
        </div>
      </header>
      
      <div className="container mx-auto px-4 py-20 text-center max-w-2xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">🚧</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-gray-600 mb-6">{description}</p>
          <p className="text-sm text-gray-500 mb-6">
            This feature is coming soon! Continue prompting to help us build this page or any other functionality you need.
          </p>
          <button 
            onClick={() => window.history.back()} 
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

// Legal pages component
function LegalPage({ type }: { type: 'terms' | 'privacy' }) {
  const content = {
    terms: {
      title: "Terms of Service",
      content: `
        Last updated: ${new Date().toLocaleDateString()}
        
        Welcome to FlowForge AI. By using our service, you agree to these terms.
        
        1. Service Description
        FlowForge AI provides AI-powered workflow automation generation services.
        
        2. User Accounts
        You are responsible for maintaining the security of your account.
        
        3. Usage Limits
        Free accounts have usage limits as described in our pricing page.
        
        4. Payment Terms
        Paid subscriptions are billed monthly or annually as selected.
        
        5. Intellectual Property
        Generated workflows belong to you. Our AI models remain our property.
        
        6. Privacy
        We respect your privacy as outlined in our Privacy Policy.
        
        7. Termination
        Either party may terminate the service with appropriate notice.
        
        For questions, contact us at legal@flowforge.ai
      `
    },
    privacy: {
      title: "Privacy Policy",
      content: `
        Last updated: ${new Date().toLocaleDateString()}
        
        FlowForge AI respects your privacy and is committed to protecting your data.
        
        1. Information We Collect
        - Account information (email, name)
        - Workflow descriptions and generated code
        - Usage analytics and performance data
        
        2. How We Use Information
        - To provide and improve our services
        - To generate AI-powered workflows
        - To communicate with you about your account
        
        3. Information Sharing
        We do not sell your personal information. We may share data with:
        - Service providers who help us operate our business
        - Law enforcement when required by law
        
        4. Data Security
        We use industry-standard security measures to protect your data.
        
        5. Your Rights
        You can access, update, or delete your personal information.
        
        6. Contact Us
        For privacy questions, contact us at privacy@flowforge.ai
      `
    }
  };
  
  const pageContent = content[type];
  
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              FlowForge AI
            </span>
          </div>
          <a href="/" className="text-blue-600 hover:text-blue-800">Back to Home</a>
        </div>
      </header>
      
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{pageContent.title}</h1>
          <div className="prose prose-gray max-w-none">
            {pageContent.content.split('\n').map((line, index) => (
              <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                {line.trim()}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <UsageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </UsageProvider>
    </AuthProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
