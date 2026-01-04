import HomePage from './pages/HomePage';
import CalculatorPage from './pages/CalculatorPage';
import ResultsPage from './pages/ResultsPage';
import HistoryPage from './pages/HistoryPage';
import EducationPage from './pages/EducationPage';
import RemindersPage from './pages/RemindersPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <HomePage />,
    visible: true,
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
    visible: true,
  },
  {
    name: 'Education',
    path: '/education',
    element: <EducationPage />,
    visible: true,
  },
  {
    name: 'Reminders',
    path: '/reminders',
    element: <RemindersPage />,
    visible: true,
  },
];

export default routes;
