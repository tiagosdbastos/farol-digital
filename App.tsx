import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  AtkinsonHyperlegible_400Regular,
  AtkinsonHyperlegible_700Bold,
  useFonts,
} from '@expo-google-fonts/atkinson-hyperlegible';
import { BottomNav, MainTab } from './src/components/BottomNav';
import { FloatingHelpButton } from './src/components/FloatingHelpButton';
import { AppProvider, useApp } from './src/context/AppContext';
import { HelpContactScreen } from './src/screens/HelpContactScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { ScamPreventionScreen } from './src/screens/ScamPreventionScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { TrailScreen } from './src/screens/TrailScreen';
import { TutorialScreen } from './src/screens/TutorialScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';

type AuthRoute = 'welcome' | 'register' | 'login';
type LoggedRoute = 'home' | 'trail' | 'tutorial' | 'scams' | 'contact' | 'settings';

function RootNavigator() {
  const { isReady, isLoggedIn, colors, accessibility } = useApp();
  const [authRoute, setAuthRoute] = useState<AuthRoute>('welcome');
  const [loggedRoute, setLoggedRoute] = useState<LoggedRoute>('home');

  if (!isReady) {
    return (
      <View style={[styles.loader, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!isLoggedIn) {
    if (authRoute === 'register') {
      return <RegisterScreen onBackToWelcome={() => setAuthRoute('welcome')} />;
    }
    if (authRoute === 'login') {
      return <LoginScreen onBackToWelcome={() => setAuthRoute('welcome')} />;
    }
    return (
      <WelcomeScreen
        onCreateAccount={() => setAuthRoute('register')}
        onHaveAccount={() => setAuthRoute('login')}
      />
    );
  }

  const activeTab: MainTab =
    loggedRoute === 'trail' || loggedRoute === 'tutorial'
      ? 'trail'
      : loggedRoute === 'contact'
      ? 'contact'
      : loggedRoute === 'settings'
      ? 'settings'
      : 'home';

  const showHelpFab = loggedRoute !== 'contact' && loggedRoute !== 'tutorial';

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <StatusBar style={accessibility.highContrast ? 'light' : 'dark'} />

      <View style={styles.content}>
        {loggedRoute === 'home' && (
          <HomeScreen
            onOpenTrail={() => setLoggedRoute('trail')}
            onOpenTutorial={() => setLoggedRoute('tutorial')}
            onOpenScams={() => setLoggedRoute('scams')}
          />
        )}
        {loggedRoute === 'trail' && (
          <TrailScreen
            onStartWhatsAppTutorial={() => setLoggedRoute('tutorial')}
          />
        )}
        {loggedRoute === 'tutorial' && (
          <TutorialScreen
            onExitToTrail={() => setLoggedRoute('trail')}
            onExitToHome={() => setLoggedRoute('home')}
          />
        )}
        {loggedRoute === 'scams' && (
          <ScamPreventionScreen onBack={() => setLoggedRoute('home')} />
        )}
        {loggedRoute === 'contact' && (
          <HelpContactScreen onBackHome={() => setLoggedRoute('home')} />
        )}
        {loggedRoute === 'settings' && <SettingsScreen />}

        {showHelpFab ? (
          <FloatingHelpButton onPress={() => setLoggedRoute('contact')} />
        ) : null}
      </View>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => setLoggedRoute(tab)}
      />
    </SafeAreaView>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    AtkinsonHyperlegible_400Regular,
    AtkinsonHyperlegible_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#1F6FD1" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <RootNavigator />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F9FC',
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    position: 'relative',
  },
});
