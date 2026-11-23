import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  AccessibilitySettings,
  HelpRequest,
  TrustedContact,
  TutorialAssessment,
  TutorialProgress,
  UserProfile,
} from '../types/app';
import {
  getTypographyScale,
  HIGH_CONTRAST_COLORS,
  STANDARD_COLORS,
  ThemeColors,
  TypographyScale,
} from '../theme/tokens';
import { hashPin, verifyPin } from '../services/cryptoService';
import { speechService } from '../services/speechService';

const STORAGE_KEYS = {
  USER: '@farol_digital/user_profile',
  ACCESSIBILITY: '@farol_digital/accessibility',
  PROGRESS: '@farol_digital/tutorial_progress',
  HELP_REQUESTS: '@farol_digital/help_requests',
  SESSION: '@farol_digital/is_logged_in',
};

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  largeText: false,
  highContrast: false,
  voiceEnabled: false,
};

const DEFAULT_PROGRESS: TutorialProgress = {
  currentStepIndex: 0,
  alertConfirmed: false,
  completed: false,
};

interface RegisterPayload {
  name: string;
  age: number;
  pin: string;
  lgpdConsent: boolean;
  trustedContact: TrustedContact;
}

interface AppContextValue {
  isReady: boolean;
  isLoggedIn: boolean;
  user: UserProfile | null;
  accessibility: AccessibilitySettings;
  progress: TutorialProgress;
  helpRequests: HelpRequest[];
  colors: ThemeColors;
  typography: TypographyScale;
  registerUser: (payload: RegisterPayload) => Promise<void>;
  loginWithPin: (identifier: string, pin: string) => Promise<{ ok: boolean; error?: string }>;
  resetPinLocally: (newPin: string) => Promise<void>;
  logout: () => Promise<void>;
  updateTrustedContact: (contact: TrustedContact) => Promise<void>;
  updatePin: (newPin: string) => Promise<void>;
  deleteAllDataLgpd: () => Promise<void>;
  setAccessibilitySetting: <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => Promise<void>;
  saveTutorialStep: (stepIndex: number) => Promise<void>;
  confirmScamAlert: () => Promise<void>;
  completeTutorialWithAssessment: (assessment: Omit<TutorialAssessment, 'completedAt'>) => Promise<void>;
  restartTutorial: () => Promise<void>;
  recordHelpRequest: (topic: string) => Promise<void>;
  speakText: (text: string) => void;
  stopSpeech: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);
  const [progress, setProgress] = useState<TutorialProgress>(DEFAULT_PROGRESS);
  const [helpRequests, setHelpRequests] = useState<HelpRequest[]>([]);

  useEffect(() => {
    async function hydrate() {
      try {
        const [rawUser, rawAcc, rawProg, rawHelp, rawSession] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.USER),
          AsyncStorage.getItem(STORAGE_KEYS.ACCESSIBILITY),
          AsyncStorage.getItem(STORAGE_KEYS.PROGRESS),
          AsyncStorage.getItem(STORAGE_KEYS.HELP_REQUESTS),
          AsyncStorage.getItem(STORAGE_KEYS.SESSION),
        ]);

        if (rawUser) setUser(JSON.parse(rawUser));
        if (rawAcc) setAccessibility({ ...DEFAULT_ACCESSIBILITY, ...JSON.parse(rawAcc) });
        if (rawProg) setProgress({ ...DEFAULT_PROGRESS, ...JSON.parse(rawProg) });
        if (rawHelp) setHelpRequests(JSON.parse(rawHelp));
        if (rawSession === 'true' && rawUser) setIsLoggedIn(true);
      } finally {
        setIsReady(true);
      }
    }
    hydrate();
  }, []);

  const colors = useMemo(
    () => (accessibility.highContrast ? HIGH_CONTRAST_COLORS : STANDARD_COLORS),
    [accessibility.highContrast]
  );

  const typography = useMemo(
    () => getTypographyScale(accessibility.largeText),
    [accessibility.largeText]
  );

  const registerUser = useCallback(async (payload: RegisterPayload) => {
    const pinHash = await hashPin(payload.pin);
    const newProfile: UserProfile = {
      name: payload.name.trim(),
      age: payload.age,
      pinHash,
      lgpdConsent: payload.lgpdConsent,
      trustedContact: {
        name: payload.trustedContact.name.trim(),
        phone: payload.trustedContact.phone.trim(),
      },
      createdAt: new Date().toISOString(),
    };
    setUser(newProfile);
    setIsLoggedIn(true);
    await Promise.all([
      AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newProfile)),
      AsyncStorage.setItem(STORAGE_KEYS.SESSION, 'true'),
    ]);
  }, []);

  const loginWithPin = useCallback(
    async (identifier: string, pin: string) => {
      if (!user) {
        return {
          ok: false,
          error: 'Ainda não encontramos uma conta neste aparelho. Toque em "Criar minha conta".',
        };
      }

      const cleanId = identifier.trim().toLowerCase();
      const userNameLower = user.name.trim().toLowerCase();
      const userPhoneDigits = user.trustedContact.phone.replace(/\D/g, '');
      const inputDigits = identifier.replace(/\D/g, '');

      const matchesName = cleanId.length > 0 && userNameLower.includes(cleanId);
      const matchesPhone = inputDigits.length >= 4 && userPhoneDigits.includes(inputDigits);

      if (!matchesName && !matchesPhone) {
        return {
          ok: false,
          error: `Não encontramos esse nome. Tente usar "${user.name}".`,
        };
      }

      const valid = await verifyPin(pin, user.pinHash);
      if (!valid) {
        return {
          ok: false,
          error: 'A senha de 4 números não conferiu. Confira com calma e tente de novo.',
        };
      }

      setIsLoggedIn(true);
      await AsyncStorage.setItem(STORAGE_KEYS.SESSION, 'true');
      return { ok: true };
    },
    [user]
  );

  const resetPinLocally = useCallback(
    async (newPin: string) => {
      if (!user) return;
      const pinHash = await hashPin(newPin);
      const updated = { ...user, pinHash };
      setUser(updated);
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
    },
    [user]
  );

  const logout = useCallback(async () => {
    speechService.stop();
    setIsLoggedIn(false);
    await AsyncStorage.setItem(STORAGE_KEYS.SESSION, 'false');
  }, []);

  const updateTrustedContact = useCallback(
    async (contact: TrustedContact) => {
      if (!user) return;
      const updated: UserProfile = {
        ...user,
        trustedContact: {
          name: contact.name.trim(),
          phone: contact.phone.trim(),
        },
      };
      setUser(updated);
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(updated));
    },
    [user]
  );

  const updatePin = useCallback(
    async (newPin: string) => {
      await resetPinLocally(newPin);
    },
    [resetPinLocally]
  );

  const deleteAllDataLgpd = useCallback(async () => {
    speechService.stop();
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    setUser(null);
    setIsLoggedIn(false);
    setAccessibility(DEFAULT_ACCESSIBILITY);
    setProgress(DEFAULT_PROGRESS);
    setHelpRequests([]);
  }, []);

  const setAccessibilitySetting = useCallback(
    async <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
      const next = { ...accessibility, [key]: value };
      setAccessibility(next);
      await AsyncStorage.setItem(STORAGE_KEYS.ACCESSIBILITY, JSON.stringify(next));
      if (key === 'voiceEnabled' && value === false) {
        speechService.stop();
      }
    },
    [accessibility]
  );

  const saveTutorialStep = useCallback(
    async (stepIndex: number) => {
      const next: TutorialProgress = {
        ...progress,
        currentStepIndex: stepIndex,
      };
      setProgress(next);
      await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(next));
    },
    [progress]
  );

  const confirmScamAlert = useCallback(async () => {
    const next: TutorialProgress = {
      ...progress,
      alertConfirmed: true,
    };
    setProgress(next);
    await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(next));
  }, [progress]);

  const completeTutorialWithAssessment = useCallback(
    async (assessment: Omit<TutorialAssessment, 'completedAt'>) => {
      const next: TutorialProgress = {
        ...progress,
        completed: true,
        alertConfirmed: true,
        assessment: {
          ...assessment,
          completedAt: new Date().toISOString(),
        },
      };
      setProgress(next);
      await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(next));
    },
    [progress]
  );

  const restartTutorial = useCallback(async () => {
    const next: TutorialProgress = {
      currentStepIndex: 0,
      alertConfirmed: false,
      completed: progress.completed,
      assessment: progress.assessment,
    };
    setProgress(next);
    await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(next));
  }, [progress.assessment, progress.completed]);

  const recordHelpRequest = useCallback(
    async (topic: string) => {
      const newReq: HelpRequest = {
        id: String(Date.now()),
        topic: topic.trim() || 'Dúvida geral no aplicativo',
        createdAt: new Date().toISOString(),
      };
      const next = [newReq, ...helpRequests];
      setHelpRequests(next);
      await AsyncStorage.setItem(STORAGE_KEYS.HELP_REQUESTS, JSON.stringify(next));
    },
    [helpRequests]
  );

  const speakText = useCallback((text: string) => {
    speechService.speak(text);
  }, []);

  const stopSpeech = useCallback(() => {
    speechService.stop();
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      isReady,
      isLoggedIn,
      user,
      accessibility,
      progress,
      helpRequests,
      colors,
      typography,
      registerUser,
      loginWithPin,
      resetPinLocally,
      logout,
      updateTrustedContact,
      updatePin,
      deleteAllDataLgpd,
      setAccessibilitySetting,
      saveTutorialStep,
      confirmScamAlert,
      completeTutorialWithAssessment,
      restartTutorial,
      recordHelpRequest,
      speakText,
      stopSpeech,
    }),
    [
      isReady,
      isLoggedIn,
      user,
      accessibility,
      progress,
      helpRequests,
      colors,
      typography,
      registerUser,
      loginWithPin,
      resetPinLocally,
      logout,
      updateTrustedContact,
      updatePin,
      deleteAllDataLgpd,
      setAccessibilitySetting,
      saveTutorialStep,
      confirmScamAlert,
      completeTutorialWithAssessment,
      restartTutorial,
      recordHelpRequest,
      speakText,
      stopSpeech,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
