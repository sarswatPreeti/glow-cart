import { useState } from 'react';
import { Eye, EyeOff, Mail, Apple } from 'lucide-react';
import { CustomButton } from '@/components/ui/custom-button';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email && password) {
        login({
          id: '1',
          name: 'Olivia',
          email: email,
          avatar: '/src/assets/user-avatar.jpg'
        });
        toast.success('Welcome back!');
        navigate('/home');
      } else {
        toast.error('Please fill in all fields');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleSocialLogin = (provider: string) => {
    toast.info(`${provider} login not implemented yet`);
  };

  return (
    <div className="min-h-screen gradient-background">
      <div className="flex flex-col min-h-screen">
        {/* Header Section */}
        <div className="flex-1 flex flex-col justify-center px-8 pt-16 pb-8">
          <div className="max-w-md mx-auto w-full">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl font-bold text-white mb-3">
                Hello Again!
              </h1>
              <p className="text-lg text-white/80">
                Welcome back you've been missed.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6 animate-slide-up">
              {/* Email Input */}
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email Id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pr-12"
                  required
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>

              {/* Password Input */}
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <button
                  type="button"
                  className="text-primary font-medium hover:underline"
                  onClick={() => toast.info('Password reset not implemented yet')}
                >
                  Forgot password
                </button>
              </div>

              {/* Login Button */}
              <CustomButton
                type="submit"
                size="full"
                disabled={isLoading}
                className="mt-8"
              >
                {isLoading ? 'Logging In...' : 'Log In'}
              </CustomButton>
            </form>

            {/* Social Login */}
            <div className="mt-8 animate-slide-up">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-6 bg-transparent text-white/80">
                    Or Continue With
                  </span>
                </div>
              </div>

              <div className="flex justify-center space-x-6">
                <button
                  onClick={() => handleSocialLogin('Google')}
                  className="w-14 h-14 bg-card rounded-xl flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                >
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    G
                  </div>
                </button>
                <button
                  onClick={() => handleSocialLogin('Apple')}
                  className="w-14 h-14 bg-card rounded-xl flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                >
                  <Apple className="w-6 h-6 text-foreground" />
                </button>
                <button
                  onClick={() => handleSocialLogin('Facebook')}
                  className="w-14 h-14 bg-card rounded-xl flex items-center justify-center hover:scale-105 transition-transform shadow-md"
                >
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    f
                  </div>
                </button>
              </div>
            </div>

            {/* Register Link */}
            <div className="text-center mt-8">
              <span className="text-white/70">Not a Member? </span>
              <button
                onClick={() => navigate('/register')}
                className="text-primary font-semibold hover:underline"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;