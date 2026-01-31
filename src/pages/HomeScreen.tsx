import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Settings } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

// Import Custom Icons
import CalculateIcon from '@/assets/icons/unblurimageai_Calculate_dark-removebg-preview.png';
import HistoryIcon from '@/assets/icons/unblurimageai_History_dark-removebg-preview.png';
import EducationIcon from '@/assets/icons/unblurimageai_Education-removebg-preview.png';
// import ProfileIcon from '@/assets/icons/unblurimageai_Profile_dark-removebg-preview.png';

const menuItems = [
  {
    iconSrc: CalculateIcon,
    label: 'Start Calculation',
    description: 'Calculate your tax',
    path: '/calculator',
    color: 'bg-primary/10 text-primary',
  },
  {
    iconSrc: HistoryIcon,
    label: 'View Past Results',
    description: 'See your history',
    path: '/history',
    color: 'bg-secondary/10 text-secondary-foreground',
  },
  {
    iconSrc: EducationIcon,
    label: 'Tax Education',
    description: 'Learn about taxes',
    path: '/education',
    color: 'bg-accent/10 text-accent-foreground',
  },
  {
    icon: Settings, // Keep Lucide for now as no clear replacement
    label: 'Settings',
    description: 'App preferences',
    path: '/settings',
    color: 'bg-muted text-muted-foreground',
  },
];

export default function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-background">
      <div className="container max-w-4xl mx-auto p-6 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4 pt-8"
        >
          <div className="w-24 h-24 mx-auto">
            <img src="/logo.png" alt="Finiva Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Finiva</h1>
          <p className="text-muted-foreground">Nigerian Tax Calculator</p>
          <p className="text-sm text-muted-foreground">Nigeria Tax Act 2025</p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card
                  className="cursor-pointer transition-all hover:shadow-xl border-2 hover:border-primary/50"
                  onClick={() => navigate(item.path)}
                >
                  <CardContent className="p-8">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex flex-col items-center text-center gap-4"
                    >
                      <div className={`w-20 h-20 rounded-2xl ${item.color} flex items-center justify-center overflow-hidden`}>
                        {item.iconSrc ? (
                            <img src={item.iconSrc} alt={item.label} className="w-12 h-12 object-contain" />
                        ) : (
                            Icon && <Icon className="w-10 h-10" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{item.label}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-sm text-muted-foreground pt-4 pb-8"
        >
          <p>All calculations are based on the Nigeria Tax Act 2025</p>
          <p className="mt-1">Administered by the Nigeria Revenue Service (NRS)</p>
          <p className="mt-4 text-xs">© 2026 Finiva. All rights reserved.</p>
        </motion.div>
      </div>
    </div>
  );
}
