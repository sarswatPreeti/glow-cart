import { 
  MapPin, 
  Package, 
  Globe, 
  Bell, 
  Phone, 
  HelpCircle, 
  Shield, 
  FileText, 
  LogOut,
  Edit3,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useNavigate } from 'react-router-dom';
import MobileNavigation from '@/components/layout/MobileNavigation';
import userAvatar from '@/assets/user-avatar.jpg';

const Profile = () => {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const profileMenuItems = [
    {
      icon: MapPin,
      title: 'Address',
      subtitle: 'Manage your saved address',
      action: () => console.log('Address clicked'),
    },
    {
      icon: Package,
      title: 'Order History',
      subtitle: 'View your past orders',
      action: () => console.log('Order History clicked'),
    },
    {
      icon: Globe,
      title: 'Language',
      subtitle: '',
      action: () => console.log('Language clicked'),
    },
    {
      icon: Bell,
      title: 'Notifications',
      subtitle: '',
      action: () => console.log('Notifications clicked'),
    },
  ];

  const supportMenuItems = [
    {
      icon: Phone,
      title: 'Contact Us',
      action: () => console.log('Contact Us clicked'),
    },
    {
      icon: HelpCircle,
      title: 'Get Help',
      action: () => console.log('Get Help clicked'),
    },
    {
      icon: Shield,
      title: 'Privacy Policy',
      action: () => console.log('Privacy Policy clicked'),
    },
    {
      icon: FileText,
      title: 'Terms and Conditions',
      action: () => console.log('Terms clicked'),
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <button className="p-2 hover:bg-accent rounded-lg transition-colors">
            <MoreHorizontal className="w-6 h-6 text-foreground" />
          </button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* User Info Card */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-secondary">
                <img
                  src={userAvatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground">
                {user?.name || 'Olivia'}
              </h2>
              <p className="text-muted-foreground">
                {user?.email || 'Oliva@gmail.com'}
              </p>
            </div>
            <button className="p-2 hover:bg-accent rounded-lg transition-colors">
              <Edit3 className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Profile Menu Items */}
        <div className="space-y-2">
          {profileMenuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full bg-card rounded-2xl p-4 border border-border hover:bg-accent transition-colors group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-foreground">{item.title}</p>
                    {item.subtitle && (
                      <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Support Section */}
        <div className="space-y-2">
          {supportMenuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={item.action}
                className="w-full bg-card rounded-2xl p-4 border border-border hover:bg-accent transition-colors group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-foreground">{item.title}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-card rounded-2xl p-4 border border-border hover:bg-destructive/10 transition-colors group"
        >
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-destructive/10 transition-colors">
              <LogOut className="w-5 h-5 text-destructive" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-destructive">Log Out</p>
            </div>
          </div>
        </button>
      </div>

      <MobileNavigation />
    </div>
  );
};

export default Profile;