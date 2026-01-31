import SplashScreen from './pages/SplashScreen';
import OnboardingFlow from './pages/OnboardingFlow';
import HomePage from './pages/HomePage';
import StatePage from './pages/StatePage';
import CalculatorPage from './pages/CalculatorPage';
import ResultsPage from './pages/ResultsPage';
import HistoryPage from './pages/HistoryPage';
import EducationPage from './pages/EducationPage';
import RemindersPage from './pages/RemindersPage';
import SettingsPage from './pages/SettingsPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Splash',
    path: '/',
    element: <SplashScreen />,
    visible: false,
  },
  {
    name: 'Onboarding',
    path: '/onboarding',
    element: <OnboardingFlow />,
    visible: false,
  },
  {
    name: 'Home',
    path: '/home',
    element: <HomePage />,
    visible: false,
  },
  {
    name: 'State Selection',
    path: '/state',
    element: <StatePage />,
    visible: false,
  },
  {
    name: 'Calculator',
    path: '/calculator',
    element: <CalculatorPage />,
    visible: false,
  },
  {
    name: 'Results',
    path: '/results',
    element: <ResultsPage />,
    visible: false,
  },

  {
    name: 'History',
    path: '/history',
    element: <HistoryPage />,
    visible: false,
  },
  {
    name: 'Education',
    path: '/education',
    element: <EducationPage />,
    visible: false,
  },
  {
    name: 'Reminders',
    path: '/reminders',
    element: <RemindersPage />,
    visible: false,
  },
  {
    name: 'Settings',
    path: '/settings',
    element: <SettingsPage />,
    visible: false,
  },
];

export default routes;
