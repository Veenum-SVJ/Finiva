import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Briefcase, User, Building2, Building } from 'lucide-react';
import type { UserProfile, NigerianState } from '@/types/tax';
import { NIGERIAN_STATES } from '@/types/tax';
import { saveUserProfile, saveUserState } from '@/utils/storage';

const profiles: Array<{ value: UserProfile; label: string; icon: typeof User; description: string }> = [
  {
    value: 'employee',
    label: 'Employee',
    icon: User,
    description: 'Salaried workers with PAYE',
  },
  {
    value: 'self-employed',
    label: 'Self-Employed',
    icon: Briefcase,
    description: 'Freelancers and contractors',
  },
  {
    value: 'small-business',
    label: 'Small Business',
    icon: Building2,
    description: 'Small business owners',
  },
  {
    value: 'corporation',
    label: 'Corporation',
    icon: Building,
    description: 'Registered companies',
  },
];

export default function OnboardingFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | ''>('');
  const [selectedState, setSelectedState] = useState<NigerianState | ''>('');

  const handleProfileSelect = (profile: UserProfile) => {
    setSelectedProfile(profile);
  };

  const handleContinueFromStep1 = () => {
    setStep(2);
  };

  const handleContinueFromStep2 = () => {
    if (selectedProfile) {
      // Save profile using storage utility
      saveUserProfile(selectedProfile);
      setStep(3);
    }
  };

  const handleComplete = () => {
    if (selectedState) {
      // Save state using storage utility
      saveUserState(selectedState);
      // Mark onboarding as complete
      localStorage.setItem('onboarding_completed', 'true');
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="text-center space-y-6">
                <div className="w-32 h-32 mx-auto">
                  <img src="/logo.png" alt="Finiva Logo" className="w-full h-full object-contain" />
                </div>
                <h1 className="text-4xl font-bold text-foreground">
                  Welcome to Finiva
                </h1>
                <p className="text-lg text-muted-foreground max-w-md mx-auto">
                  Your Nigerian Tax Calculator. Calculate your tax obligations accurately with the Nigeria Tax Act 2025 rules.
                </p>
              </div>

              <div className="flex justify-center">
                <Button onClick={handleContinueFromStep1} size="lg" className="px-12">
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Select Your Profile</h2>
                <p className="text-muted-foreground">Choose the option that best describes you</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profiles.map((profile, index) => {
                  const Icon = profile.icon;
                  return (
                    <motion.div
                      key={profile.value}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card
                        className={`cursor-pointer transition-all hover:shadow-lg ${
                          selectedProfile === profile.value
                            ? 'ring-2 ring-primary bg-primary/5'
                            : 'hover:bg-muted/50'
                        }`}
                        onClick={() => handleProfileSelect(profile.value)}
                      >
                        <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                          <motion.div
                            whileTap={{ scale: 0.95 }}
                            className={`w-16 h-16 rounded-full flex items-center justify-center ${
                              selectedProfile === profile.value
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted'
                            }`}
                          >
                            <Icon className="w-8 h-8" />
                          </motion.div>
                          <div>
                            <h3 className="font-semibold text-lg">{profile.label}</h3>
                            <p className="text-sm text-muted-foreground">{profile.description}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={handleContinueFromStep2}
                  disabled={!selectedProfile}
                  size="lg"
                  className="px-12"
                >
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-foreground">Choose Your State</h2>
                <p className="text-muted-foreground">Select your state of residence</p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="max-w-md mx-auto"
              >
                <Select 
                  value={selectedState} 
                  onValueChange={(value) => setSelectedState(value as NigerianState)}
                >
                  <SelectTrigger className="w-full h-12">
                    <SelectValue placeholder="Select your state" />
                  </SelectTrigger>
                  <SelectContent>
                    {NIGERIAN_STATES.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="flex justify-center"
              >
                <Button
                  onClick={handleComplete}
                  disabled={!selectedState}
                  size="lg"
                  className="px-12"
                >
                  Get Started
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-2 mt-8"
        >
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === step ? 'w-8 bg-primary' : 'w-2 bg-muted'
              }`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
