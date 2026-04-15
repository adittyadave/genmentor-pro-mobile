import 'react-native-gesture-handler';
import { registerRootComponent } from 'expo';

import App from './App';
import { ErrorBoundary } from './ErrorBoundary';
import React from 'react';

const RootComponent = () => (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(RootComponent);
