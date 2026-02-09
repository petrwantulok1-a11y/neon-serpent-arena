import React, { useState } from 'react';
import { useGameStore } from '@/lib/gameStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { X, User, Lock, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { authMode, setAuthMode, setUser, setAuthError, authError } = useGameStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim() || !password) {
      setStatusMessage('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setStatusMessage('');

    try {
      const endpoint = authMode === 'login' ? '/login' : '/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();

      if (!data.ok) {
        setStatusMessage(data.msg || `${authMode === 'login' ? 'Login' : 'Registration'} failed`);
        return;
      }

      if (authMode === 'register') {
        setStatusMessage('Registered! Please login now.');
        setAuthMode('login');
      } else {
        setUser(data.user);
        setStatusMessage('Login successful!');
        setTimeout(onClose, 500);
      }
    } catch (error) {
      setStatusMessage('Connection error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative glass-strong rounded-2xl p-8 w-full max-w-md mx-4 animate-scale-in border border-border">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-secondary transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-orbitron font-bold text-glow-cyan text-primary">
            {authMode === 'login' ? 'Welcome Back' : 'Join Arena'}
          </h2>
          <p className="text-muted-foreground mt-2">
            {authMode === 'login' 
              ? 'Sign in to your account' 
              : 'Create your account to save progress'
            }
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm font-medium">
              Username
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="pl-10 bg-secondary/50 border-border focus:border-primary"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="pl-10 bg-secondary/50 border-border focus:border-primary"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Status message */}
          {statusMessage && (
            <p className={cn(
              "text-sm text-center",
              statusMessage.includes('successful') || statusMessage.includes('Registered')
                ? "text-neon-green"
                : "text-destructive"
            )}>
              {statusMessage}
            </p>
          )}

          {/* Submit button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full gradient-primary text-primary-foreground font-bold py-6 text-lg"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              authMode === 'login' ? 'Sign In' : 'Create Account'
            )}
          </Button>
        </form>

        {/* Toggle mode */}
        <div className="mt-6 text-center">
          <span className="text-muted-foreground">
            {authMode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          </span>
          <button
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="text-primary font-semibold hover:underline"
          >
            {authMode === 'login' ? 'Register' : 'Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};
