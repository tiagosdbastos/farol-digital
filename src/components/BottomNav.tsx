import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Home, Map, Settings, UserRound } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS } from '../theme/tokens';

export type MainTab = 'home' | 'trail' | 'contact' | 'settings';

interface BottomNavProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  const { colors, typography, accessibility } = useApp();
  const insets = useSafeAreaInsets();

  const items: { key: MainTab; label: string; Icon: typeof Home }[] = [
    { key: 'home', label: 'Início', Icon: Home },
    { key: 'trail', label: 'Trilhas', Icon: Map },
    { key: 'contact', label: 'Contato', Icon: UserRound },
    { key: 'settings', label: 'Ajustes', Icon: Settings },
  ];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.navBg,
          borderTopColor: colors.navBorder,
          paddingBottom: Math.max(insets.bottom, 12),
        },
      ]}
    >
      {items.map(({ key, label, Icon }) => {
        const isActive = activeTab === key;
        const itemBg = isActive ? colors.navActiveBg : colors.navBg;
        const itemColor = isActive ? colors.navActiveText : colors.textPrimary;

        return (
          <TouchableOpacity
            key={key}
            activeOpacity={0.8}
            onPress={() => onSelectTab(key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={label}
            style={[
              styles.tab,
              {
                backgroundColor: itemBg,
                borderColor:
                  isActive && accessibility.highContrast ? colors.help : 'transparent',
                borderWidth: isActive && accessibility.highContrast ? 2 : 0,
              },
            ]}
          >
            <Icon size={26} color={itemColor} strokeWidth={2.2} />
            <Text
              adjustsFontSizeToFit
              minimumFontScale={0.75}
              numberOfLines={1}
              style={[
                styles.label,
                {
                  color: itemColor,
                  fontSize: Math.min(typography.label, 18),
                  fontFamily: isActive ? FONT_FAMILY.bold : FONT_FAMILY.regular,
                },
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 2,
    paddingTop: 10,
    paddingHorizontal: 8,
    gap: 4,
  },
  tab: {
    flex: 1,
    minHeight: 68,
    borderRadius: RADIUS.input,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 4,
  },
  label: {
    textAlign: 'center',
  },
});
