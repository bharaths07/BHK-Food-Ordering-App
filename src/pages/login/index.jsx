import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Header from '../../components/ui/Header';
import LoginForm from './components/LoginForm';
import SocialLoginButton from './components/SocialLoginButton';
import AuthBackground from './components/AuthBackground';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
  };

  const handleLoginSuccess = () => {
    console.log('Login successful');
  };

  return (
    <>
      <Header />
      <div className="main-content min-h-screen bg-background flex items-center justify-center px-4 py-8 relative">
        <AuthBackground />
        
        <div className="w-full max-w-md relative z-10">
          <div className="bg-card rounded-2xl shadow-xl border border-border p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mb-4">
                <Icon name="Utensils" size={32} color="white" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
              <p className="text-muted-foreground">Sign in to continue to BHK Food</p>
            </div>

            <LoginForm onLoginSuccess={handleLoginSuccess} />

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-card text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <div className="space-y-3">
              <SocialLoginButton
                provider="google"
                icon="Mail"
                onClick={() => handleSocialLogin('Google')}
              />
              <SocialLoginButton
                provider="facebook"
                icon="Facebook"
                onClick={() => handleSocialLogin('Facebook')}
              />
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Create Account
                </Link>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Icon name="Shield" size={16} />
                <span>Secure Login</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              By continuing, you agree to BHK Food's{' '}
              <Link to="/terms" className="text-primary hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;