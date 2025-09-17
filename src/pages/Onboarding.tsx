import { CustomButton } from '@/components/ui/custom-button';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-cosmetics.jpg';

const Onboarding = () => {
  const navigate = useNavigate();

  return (
    <div className="hero-section">
      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto">
        {/* Hero Image */}
        <div className="w-full max-w-xs mb-8 animate-fade-in">
          <img
            src={heroImage}
            alt="Viorra Cosmetics"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>

        {/* Brand Name */}
        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-5xl font-bold text-white mb-2 tracking-wide">
            Viorra
          </h1>
          <p className="text-xl text-white/90 font-medium">
            Your Beauty, Delivered.
          </p>
        </div>

        {/* Get Started Button */}
        <div className="w-full px-8 animate-slide-up">
          <CustomButton
            size="full"
            onClick={() => navigate('/login')}
            className="shadow-lg hover:shadow-xl"
          >
            Get Started
          </CustomButton>
        </div>

        {/* Progress Indicator */}
        <div className="flex space-x-2 mt-12">
          <div className="w-8 h-1 bg-white rounded-full"></div>
          <div className="w-4 h-1 bg-white/40 rounded-full"></div>
          <div className="w-4 h-1 bg-white/40 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;