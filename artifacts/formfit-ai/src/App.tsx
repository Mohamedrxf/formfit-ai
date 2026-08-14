import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ErrorBoundary } from '@/components/error-boundary';
import NotFound from '@/pages/not-found';
import {
  AICoachPage,
  AssessmentPage,
  DashboardPage,
  ExerciseDetailPage,
  ExerciseLibraryPage,
  LandingPage,
  MuscleDetailPage,
  MusclesPage,
  MyPlanPage,
  NutritionPage,
  ProfilePage,
  ProgressPage,
  SettingsPage,
  WorkoutDetailPage,
  WorkoutsPage,
} from '@/pages/formfit-pages';
import { Route, Router as WouterRouter, Switch, useLocation } from 'wouter';

const queryClient = new QueryClient();

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={LandingPage} />
        <Route path="/dashboard" component={DashboardPage} />
        <Route path="/assessment" component={AssessmentPage} />
        <Route path="/my-plan" component={MyPlanPage} />
        <Route path="/workouts" component={WorkoutsPage} />
        <Route path="/workouts/:id" component={WorkoutDetailPage} />
        <Route path="/exercise-library" component={ExerciseLibraryPage} />
        <Route path="/exercise/:id" component={ExerciseDetailPage} />
        <Route path="/ai-coach" component={AICoachPage} />
        <Route path="/muscles" component={MusclesPage} />
        <Route path="/muscles/:id" component={MuscleDetailPage} />
        <Route path="/nutrition" component={NutritionPage} />
        <Route path="/progress" component={ProgressPage} />
        <Route path="/profile" component={ProfilePage} />
        <Route path="/settings" component={SettingsPage} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
