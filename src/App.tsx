/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { FitnessProvider, useFitness } from './context/FitnessContext';
import { TodayOverviewScreen } from './screens/TodayOverviewScreen';
import { WorkoutsScreen } from './screens/WorkoutsScreen';
import { BodyGoalsScreen } from './screens/BodyGoalsScreen';
import { DietTrackerScreen } from './screens/DietTrackerScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { WorkoutPlayerScreen } from './screens/WorkoutPlayerScreen';
import { QuickLogScreen } from './screens/QuickLogScreen';

const ScreenRouter: React.FC = () => {
  const { route } = useFitness();

  switch (route) {
    case 'today':
      return <TodayOverviewScreen />;
    case 'workouts':
      return <WorkoutsScreen />;
    case 'body':
      return <BodyGoalsScreen />;
    case 'diet':
      return <DietTrackerScreen />;
    case 'settings':
      return <SettingsScreen />;
    case 'player':
      return <WorkoutPlayerScreen />;
    case 'quick-log':
      return <QuickLogScreen />;
  }
};

export default function App() {
  return (
    <FitnessProvider>
      <ScreenRouter />
    </FitnessProvider>
  );
}
