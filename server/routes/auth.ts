import { RequestHandler } from 'express';
import { z } from 'zod';
import { User, APIResponse, SubscriptionPlan, WorkflowPlatform } from '@shared/api';

// Mock user database (in real app, this would be a database)
const users: Map<string, User & { password: string }> = new Map();
const sessions: Map<string, string> = new Map(); // token -> userId

// Validation schemas
const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  displayName: z.string().optional(),
});

// Helper functions
function generateToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function hashPassword(password: string): string {
  // In real app, use bcrypt or similar
  return Buffer.from(password).toString('base64');
}

function verifyPassword(password: string, hash: string): boolean {
  return Buffer.from(password).toString('base64') === hash;
}

function getUserFromToken(token: string): User | null {
  const userId = sessions.get(token);
  if (!userId) return null;

  const user = users.get(userId);
  if (!user) return null;

  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

// Create mock user function (server-side version)
function createMockUser(email: string, displayName?: string): User {
  return {
    uid: `user_${Date.now()}_${Math.random().toString(36).substring(2)}`,
    email,
    displayName: displayName || email.split('@')[0],
    photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName || email)}&background=3b82f6&color=fff`,
    primaryPlatform: 'n8n' as WorkflowPlatform,
    plan: 'free' as SubscriptionPlan,
    createdAt: new Date().toISOString(),
    lastActiveAt: new Date().toISOString(),
    onboardingCompleted: false,
    preferences: {
      theme: 'light',
      emailNotifications: true,
      marketingEmails: false,
      language: 'en',
    },
  };
}

// Initialize demo user
const demoUser = createMockUser('demo@flowforge.ai', 'Demo User');
users.set(demoUser.uid, { ...demoUser, password: hashPassword('demo123') });

// Sign In
export const signIn: RequestHandler = async (req, res) => {
  try {
    const { email, password } = signInSchema.parse(req.body);
    
    // Find user by email
    const user = Array.from(users.values()).find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    // Verify password
    if (!verifyPassword(password, user.password)) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    // Generate token
    const token = generateToken();
    sessions.set(token, user.uid);
    
    // Update last active
    user.lastActiveAt = new Date().toISOString();
    
    const { password: _, ...userResponse } = user;
    
    res.json({
      success: true,
      data: {
        user: userResponse,
        token,
      },
      timestamp: new Date().toISOString(),
    } as APIResponse<{ user: User; token: string }>);
    
  } catch (error) {
    console.error('Sign in error:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Invalid input data',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString(),
    } as APIResponse);
  }
};

// Sign Up
export const signUp: RequestHandler = async (req, res) => {
  try {
    const { email, password, displayName } = signUpSchema.parse(req.body);
    
    // Check if user already exists
    const existingUser = Array.from(users.values()).find(u => u.email === email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'User already exists with this email',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    // Create new user
    const newUser = createMockUser(email, displayName);
    const userWithPassword = {
      ...newUser,
      password: hashPassword(password),
    };
    
    users.set(newUser.uid, userWithPassword);
    
    // Generate token
    const token = generateToken();
    sessions.set(token, newUser.uid);
    
    res.status(201).json({
      success: true,
      data: {
        user: newUser,
        token,
      },
      timestamp: new Date().toISOString(),
    } as APIResponse<{ user: User; token: string }>);
    
  } catch (error) {
    console.error('Sign up error:', error);
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Invalid input data',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString(),
    } as APIResponse);
  }
};

// Sign Out
export const signOut: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (token) {
      sessions.delete(token);
    }
    
    res.json({
      success: true,
      message: 'Signed out successfully',
      timestamp: new Date().toISOString(),
    } as APIResponse);
    
  } catch (error) {
    console.error('Sign out error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString(),
    } as APIResponse);
  }
};

// Validate Token
export const validate: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    const user = getUserFromToken(token);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    res.json(user);
    
  } catch (error) {
    console.error('Token validation error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString(),
    } as APIResponse);
  }
};

// Refresh Token
export const refresh: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    const user = getUserFromToken(token);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    // Generate new token
    const newToken = generateToken();
    sessions.delete(token);
    sessions.set(newToken, user.uid);
    
    res.json({
      success: true,
      data: { token: newToken },
      timestamp: new Date().toISOString(),
    } as APIResponse<{ token: string }>);
    
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString(),
    } as APIResponse);
  }
};

// Update User
export const updateUser: RequestHandler = async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    const currentUser = getUserFromToken(token);
    if (!currentUser) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    const userWithPassword = users.get(currentUser.uid);
    if (!userWithPassword) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
        timestamp: new Date().toISOString(),
      } as APIResponse);
    }
    
    // Update user data
    const updates = req.body;
    const updatedUser = {
      ...userWithPassword,
      ...updates,
      uid: currentUser.uid, // Prevent UID changes
      email: currentUser.email, // Prevent email changes (would need separate flow)
    };
    
    users.set(currentUser.uid, updatedUser);
    
    const { password, ...userResponse } = updatedUser;
    
    res.json(userResponse);
    
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      timestamp: new Date().toISOString(),
    } as APIResponse);
  }
};
