import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  Check,
  CheckCheck,
  Hand,
  Image as ImageIcon,
  MoreVertical,
  Paperclip,
  Pause,
  Play,
  Search,
  Send,
  ShieldAlert,
} from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import { TutorialMockVariant } from '../types/app';
import { FONT_FAMILY, RADIUS } from '../theme/tokens';

interface WhatsAppSimulatorProps {
  variant: TutorialMockVariant;
  tapped: boolean;
  onTapTarget: () => void;
}

const WA_HEADER = '#075E54';
const WA_CHAT_BG = '#EFEAE2';
const WA_OUTGOING_BG = '#D9FDD3';
const WA_GREEN_BTN = '#25D366';

export function WhatsAppSimulator({
  variant,
  tapped,
  onTapTarget,
}: WhatsAppSimulatorProps) {
  const { user, colors, typography, accessibility } = useApp();

  const handAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (tapped) {
      handAnim.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(handAnim, {
          toValue: 1,
          duration: 550,
          useNativeDriver: true,
        }),
        Animated.timing(handAnim, {
          toValue: 0,
          duration: 550,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [tapped, variant, handAnim]);

  const handScale = handAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.18],
  });

  const handTranslateY = handAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -4],
  });

  const contactName = user?.trustedContact?.name || 'Ana';
  const contactInitial = contactName.charAt(0).toUpperCase();
  const hc = accessibility.highContrast;

  const headerBg = hc ? '#000000' : WA_HEADER;
  const headerText = hc ? colors.help : '#FFFFFF';
  const chatBg = hc ? '#000000' : WA_CHAT_BG;
  const incomingBg = hc ? '#111111' : '#FFFFFF';
  const outgoingBg = hc ? '#1A2E1A' : WA_OUTGOING_BG;

  const renderTapBadge = (label = 'TOQUE') => {
    if (tapped) return null;
    return (
      <Animated.View
        style={[
          styles.tapBadge,
          {
            backgroundColor: '#0B2A4A',
            transform: [{ scale: handScale }, { translateY: handTranslateY }],
          },
        ]}
      >
        <Hand size={accessibility.largeText ? 18 : 16} color="#FFC83D" strokeWidth={2.5} />
        <Text
          style={[
            styles.tapBadgeText,
            { fontSize: accessibility.largeText ? 16 : 14 },
          ]}
        >
          {label}
        </Text>
      </Animated.View>
    );
  };

  const practiceBanner = (
    <View
      style={[
        styles.practiceBanner,
        {
          backgroundColor: tapped ? colors.surfaceSuccess : colors.help,
          borderBottomColor: tapped ? colors.success : colors.borderWarning,
        },
      ]}
    >
      {tapped ? (
        <Check size={18} color={colors.success} strokeWidth={3} />
      ) : (
        <Hand size={18} color={colors.textOnWarning} strokeWidth={2.5} />
      )}
      <Text
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        numberOfLines={1}
        style={[
          styles.practiceText,
          {
            color: tapped ? colors.textPrimary : colors.textOnWarning,
            fontSize: typography.small,
          },
        ]}
      >
        {tapped
          ? 'Muito bem! Toque em Avançar.'
          : 'PRATIQUE AQUI — Toque no amarelo'}
      </Text>
    </View>
  );

  // 1. LISTA DE CONVERSAS (Etapa 1)
  if (variant === 'whatsapp-home') {
    return (
      <View
        style={[
          styles.phoneFrame,
          { borderColor: hc ? colors.help : colors.border, backgroundColor: colors.surface },
        ]}
      >
        {practiceBanner}
        <View style={[styles.waHeader, { backgroundColor: headerBg }]}>
          <Text style={[styles.waHeaderTitle, { color: headerText, fontSize: typography.cardTitle }]}>
            WhatsApp
          </Text>
          <View style={styles.waHeaderIcons}>
            <Camera size={20} color={headerText} />
            <Search size={20} color={headerText} />
            <MoreVertical size={20} color={headerText} />
          </View>
        </View>

        <View style={styles.listPadding}>
          <TouchableOpacity
            activeOpacity={0.82}
            onPress={onTapTarget}
            accessibilityRole="button"
            accessibilityLabel={`Abrir conversa com ${contactName}`}
            style={[
              styles.chatListItemTarget,
              {
                backgroundColor: tapped ? colors.surfaceSuccess : colors.surfaceWarning,
                borderColor: tapped ? colors.success : colors.borderWarning,
              },
            ]}
          >
            <View style={[styles.waAvatar, { backgroundColor: hc ? colors.help : '#1F6FD1' }]}>
              <Text style={[styles.waAvatarText, { color: hc ? '#000000' : '#FFFFFF', fontSize: typography.body }]}>
                {contactInitial}
              </Text>
            </View>
            <View style={styles.chatListCenter}>
              <Text
                style={[styles.chatListName, { color: colors.textPrimary, fontSize: typography.body }]}
              >
                {contactName}
              </Text>
              <Text
                style={[styles.chatListPreview, { color: !tapped ? colors.textOnSurfaceWarning : colors.textPrimary, fontSize: typography.small - 1 }]}
              >
                {tapped ? 'Conversa aberta!' : 'Toque para abrir'}
              </Text>
            </View>
            {renderTapBadge('TOQUE')}
          </TouchableOpacity>

          <View style={[styles.chatListItem, { backgroundColor: colors.surface, borderTopColor: colors.border, borderTopWidth: 1 }]}>
            <View style={[styles.waAvatar, { backgroundColor: '#2E8B57' }]}>
              <Text style={[styles.waAvatarText, { color: '#FFFFFF', fontSize: typography.body }]}>G</Text>
            </View>
            <View style={styles.chatListCenter}>
              <View style={styles.chatListTopRow}>
                <Text style={[styles.chatListName, { color: colors.textPrimary, fontSize: typography.body }]}>
                  Grupo da Família
                </Text>
                <Text style={[styles.chatListTime, { color: colors.textSecondary, fontSize: typography.small - 2 }]}>
                  09:40
                </Text>
              </View>
              <Text numberOfLines={1} style={[styles.chatListPreviewMuted, { color: colors.textSecondary, fontSize: typography.small - 1 }]}>
                Bom dia a todos!
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  // 2 a 6: TELA INTERNA DE CONVERSA DO WHATSAPP
  const isSafety = variant === 'whatsapp-safety';

  return (
    <View
      style={[
        styles.phoneFrame,
        { borderColor: hc ? colors.help : colors.border, backgroundColor: chatBg },
      ]}
    >
      {practiceBanner}

      {isSafety ? (
        <View style={styles.safetyHeaderWrap}>
          <TouchableOpacity
            activeOpacity={0.82}
            onPress={onTapTarget}
            accessibilityRole="button"
            accessibilityLabel="Conferir número desconhecido no topo"
            style={[
              styles.waChatHeaderTargetCol,
              {
                backgroundColor: tapped ? colors.surfaceDanger : colors.surfaceWarning,
                borderColor: tapped ? colors.danger : colors.borderWarning,
              },
            ]}
          >
            <View style={styles.safetyTopRow}>
              <View style={[styles.waSmallAvatar, { backgroundColor: colors.danger }]}>
                <Text style={[styles.waAvatarText, { color: '#FFFFFF', fontSize: typography.small }]}>?</Text>
              </View>
              <Text
                adjustsFontSizeToFit
                minimumFontScale={0.82}
                numberOfLines={1}
                style={[styles.waChatName, { color: colors.textPrimary, fontSize: typography.body, flex: 1 }]}
              >
                (11)99999-0000
              </Text>
            </View>
            <View style={styles.safetyBottomRow}>
              <Text
                style={[
                  styles.waChatSub,
                  { color: hc ? colors.help : colors.danger, fontSize: typography.small, flex: 1 },
                ]}
              >
                {tapped ? 'Número desconhecido! Não salvo.' : 'Conferir este número'}
              </Text>
              {renderTapBadge('TOQUE')}
            </View>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={[styles.waChatHeader, { backgroundColor: headerBg }]}>
          <ArrowLeft size={22} color={headerText} />
          <View style={[styles.waSmallAvatar, { backgroundColor: hc ? colors.help : '#1F6FD1' }]}>
            <Text style={[styles.waAvatarText, { color: hc ? '#000000' : '#FFFFFF', fontSize: typography.small }]}>
              {contactInitial}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.waChatName, { color: headerText, fontSize: typography.body }]}>
              {contactName}
            </Text>
            <Text style={[styles.waChatSub, { color: hc ? '#FFFFFF' : '#D9FDD3', fontSize: typography.small - 2 }]}>
              online
            </Text>
          </View>
        </View>
      )}

      {/* Área das mensagens */}
      <View style={styles.waMessagesArea}>
        {variant === 'whatsapp-audio' && (
          <TouchableOpacity
            activeOpacity={0.82}
            onPress={onTapTarget}
            accessibilityRole="button"
            accessibilityLabel="Ouvir mensagem de áudio"
            style={[
              styles.audioBubble,
              {
                backgroundColor: tapped ? colors.surfaceSuccess : colors.surfaceWarning,
                borderColor: tapped ? colors.success : colors.borderWarning,
              },
            ]}
          >
            <View style={[styles.playCircle, { backgroundColor: tapped ? colors.success : '#075E54' }]}>
              {tapped ? (
                <Pause size={22} color="#FFFFFF" />
              ) : (
                <Play size={22} color="#FFFFFF" fill="#FFFFFF" />
              )}
            </View>
            <View style={{ flex: 1, gap: 6 }}>
              <View style={styles.audioWaveTrack}>
                <View
                  style={[
                    styles.audioWaveFill,
                    {
                      width: tapped ? '78%' : '18%',
                      backgroundColor: tapped ? colors.success : '#075E54',
                    },
                  ]}
                />
              </View>
              <Text style={[styles.audioDuration, { color: !tapped ? colors.textOnSurfaceWarning : colors.textPrimary, fontSize: typography.small - 2 }]}>
                {tapped ? 'Ouvindo áudio... (0:14)' : '0:14 • Ouvir áudio'}
              </Text>
            </View>
            {renderTapBadge('OUVIR')}
          </TouchableOpacity>
        )}

        {variant === 'whatsapp-chat' && (
          <View style={[styles.incomingBubble, { backgroundColor: incomingBg, borderColor: colors.border }]}>
            <Text style={[styles.bubbleText, { color: colors.textPrimary, fontSize: typography.body }]}>
              Oi! Tudo bem por aí?
            </Text>
            <Text style={[styles.bubbleTime, { color: colors.textSecondary }]}>10:15</Text>
          </View>
        )}

        {variant === 'whatsapp-send' && (
          <>
            <View style={[styles.incomingBubble, { backgroundColor: incomingBg, borderColor: colors.border }]}>
              <Text style={[styles.bubbleText, { color: colors.textPrimary, fontSize: typography.body }]}>
                Oi! Tudo bem por aí?
              </Text>
              <Text style={[styles.bubbleTime, { color: colors.textSecondary }]}>10:15</Text>
            </View>

            {tapped ? (
              <View style={[styles.outgoingBubble, { backgroundColor: outgoingBg, borderColor: colors.borderSuccess }]}>
                <Text style={[styles.bubbleText, { color: colors.textPrimary, fontSize: typography.body }]}>
                  Oi, tudo bem!
                </Text>
                <View style={styles.outgoingMeta}>
                  <Text style={[styles.bubbleTime, { color: colors.textSecondary }]}>10:16</Text>
                  <CheckCheck size={16} color="#1F6FD1" />
                </View>
              </View>
            ) : null}
          </>
        )}

        {variant === 'whatsapp-photo' && (
          <>
            <View style={[styles.incomingBubble, { backgroundColor: incomingBg, borderColor: colors.border }]}>
              <Text style={[styles.bubbleText, { color: colors.textPrimary, fontSize: typography.body }]}>
                Manda uma foto de como está o dia aí!
              </Text>
            </View>

            {tapped ? (
              <View style={[styles.photoPreviewBubble, { backgroundColor: outgoingBg, borderColor: colors.success }]}>
                <ImageIcon size={28} color={colors.success} />
                <Text style={[styles.bubbleText, { color: colors.textPrimary, fontSize: typography.small }]}>
                  Foto escolhida da galeria!
                </Text>
                <Check size={20} color={colors.success} />
              </View>
            ) : null}
          </>
        )}

        {variant === 'whatsapp-safety' && (
          <>
            <View style={[styles.scamIncomingBubble, { backgroundColor: incomingBg, borderColor: colors.danger }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={20} color={colors.danger} />
                <Text style={[styles.scamBadgeText, { color: colors.danger, fontSize: typography.small - 2 }]}>
                  Sinal de golpe: pressa + dinheiro
                </Text>
              </View>
              <Text style={[styles.bubbleText, { color: colors.textPrimary, fontSize: typography.body }]}>
                "Oi, troquei de número! Faz um Pix urgente pra mim?"
              </Text>
            </View>

            {tapped ? (
              <View style={[styles.safetyConfirmBox, { backgroundColor: colors.surfaceSuccess, borderColor: colors.success }]}>
                <ShieldAlert size={22} color={colors.success} />
                <Text style={[styles.safetyConfirmText, { color: colors.textPrimary, fontSize: typography.small - 1 }]}>
                  Número desconhecido! Ligue para o número antigo antes de responder.
                </Text>
              </View>
            ) : null}
          </>
        )}
      </View>

      {/* Barra inferior de digitação do WhatsApp (etapas 3, 4 e 5) */}
      {(variant === 'whatsapp-chat' ||
        variant === 'whatsapp-send' ||
        variant === 'whatsapp-photo') && (
        <View style={styles.waInputBar}>
          {variant === 'whatsapp-chat' ? (
            <TouchableOpacity
              activeOpacity={0.82}
              onPress={onTapTarget}
              accessibilityRole="button"
              accessibilityLabel="Toque aqui para escrever mensagem"
              style={[
                styles.waPillInput,
                {
                  backgroundColor: tapped ? colors.surfaceSuccess : colors.surfaceWarning,
                  borderColor: tapped ? colors.success : colors.borderWarning,
                  borderWidth: 3,
                },
              ]}
            >
              <Text
                style={[styles.waPillText, { color: !tapped ? colors.textOnSurfaceWarning : colors.textPrimary, fontSize: typography.small }]}
              >
                {tapped ? 'Oi, tudo bem!' : 'Escrever aqui'}
              </Text>
              {renderTapBadge('TOQUE')}
            </TouchableOpacity>
          ) : (
            <View
              style={[
                styles.waPillInput,
                { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.waPillText, { color: colors.textPrimary, fontSize: typography.small - 1 }]}
              >
                {variant === 'whatsapp-send' && !tapped ? 'Oi, tudo bem!' : 'Mensagem'}
              </Text>
              {variant === 'whatsapp-photo' ? (
                <TouchableOpacity
                  activeOpacity={0.82}
                  onPress={onTapTarget}
                  accessibilityRole="button"
                  accessibilityLabel="Escolher foto da galeria"
                  style={[
                    styles.photoTargetBtn,
                    {
                      backgroundColor: tapped ? colors.surfaceSuccess : colors.help,
                      borderColor: tapped ? colors.success : colors.borderWarning,
                    },
                  ]}
                >
                  <Paperclip size={18} color={tapped ? colors.success : colors.textOnWarning} />
                  <Camera size={18} color={tapped ? colors.success : colors.textOnWarning} />
                </TouchableOpacity>
              ) : null}
            </View>
          )}

          {variant === 'whatsapp-send' ? (
            <Animated.View style={{ transform: [{ scale: handScale }] }}>
              <TouchableOpacity
                activeOpacity={0.82}
                onPress={onTapTarget}
                accessibilityRole="button"
                accessibilityLabel="Enviar mensagem"
                style={[
                  styles.waSendBtn,
                  {
                    backgroundColor: tapped ? colors.success : WA_GREEN_BTN,
                    borderColor: colors.help,
                    borderWidth: 3,
                  },
                ]}
              >
                <Send size={22} color="#FFFFFF" />
              </TouchableOpacity>
            </Animated.View>
          ) : (
            <View style={[styles.waSendBtn, { backgroundColor: hc ? '#333333' : WA_HEADER }]}>
              <Send size={20} color="#FFFFFF" />
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  phoneFrame: {
    borderRadius: RADIUS.card,
    borderWidth: 2,
    overflow: 'hidden',
  },
  practiceBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderBottomWidth: 2,
  },
  practiceText: {
    fontFamily: FONT_FAMILY.bold,
    textAlign: 'center',
    flexShrink: 1,
  },
  tapBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    flexShrink: 0,
  },
  tapBadgeText: {
    color: '#FFC83D',
    fontFamily: FONT_FAMILY.bold,
    fontSize: 14,
  },
  waHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  waHeaderTitle: {
    fontFamily: FONT_FAMILY.bold,
  },
  waHeaderIcons: {
    flexDirection: 'row',
    gap: 14,
  },
  listPadding: {
    padding: 12,
    gap: 10,
    minHeight: 185,
    justifyContent: 'center',
  },
  chatListItemTarget: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 3,
    gap: 12,
    minHeight: 82,
  },
  chatListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  waAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waSmallAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waAvatarText: {
    fontFamily: FONT_FAMILY.bold,
  },
  chatListCenter: {
    flex: 1,
    minWidth: 0,
    gap: 3,
  },
  chatListTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatListName: {
    fontFamily: FONT_FAMILY.bold,
  },
  chatListTime: {
    fontFamily: FONT_FAMILY.regular,
  },
  chatListPreview: {
    fontFamily: FONT_FAMILY.bold,
  },
  chatListPreviewMuted: {
    fontFamily: FONT_FAMILY.regular,
  },
  waChatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  safetyHeaderWrap: {
    padding: 10,
  },
  waChatHeaderTargetCol: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 3,
    gap: 10,
  },
  safetyTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  safetyBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  waChatName: {
    fontFamily: FONT_FAMILY.bold,
  },
  waChatSub: {
    fontFamily: FONT_FAMILY.bold,
    flexShrink: 1,
  },
  waMessagesArea: {
    padding: 14,
    gap: 10,
    minHeight: 148,
    justifyContent: 'center',
  },
  audioBubble: {
    borderRadius: 16,
    borderWidth: 3,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 78,
  },
  playCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioWaveTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D8E0E8',
    overflow: 'hidden',
  },
  audioWaveFill: {
    height: '100%',
    borderRadius: 4,
  },
  audioDuration: {
    fontFamily: FONT_FAMILY.bold,
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    maxWidth: '85%',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 4,
  },
  outgoingBubble: {
    alignSelf: 'flex-end',
    maxWidth: '85%',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 4,
  },
  outgoingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
  },
  bubbleText: {
    fontFamily: FONT_FAMILY.regular,
  },
  bubbleTime: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: 13,
    alignSelf: 'flex-end',
  },
  photoPreviewBubble: {
    alignSelf: 'flex-end',
    maxWidth: '90%',
    borderRadius: 16,
    borderWidth: 2,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scamIncomingBubble: {
    alignSelf: 'flex-start',
    width: '100%',
    borderRadius: 16,
    borderWidth: 2,
    padding: 12,
    gap: 6,
  },
  scamBadgeText: {
    fontFamily: FONT_FAMILY.bold,
    flexShrink: 1,
  },
  safetyConfirmBox: {
    borderRadius: 14,
    borderWidth: 2,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  safetyConfirmText: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
    flexShrink: 1,
  },
  waInputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 12,
    paddingTop: 4,
    gap: 8,
  },
  waPillInput: {
    flex: 1,
    minWidth: 0,
    minHeight: 58,
    borderRadius: 29,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  waPillText: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
    flexShrink: 1,
  },
  photoTargetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 2,
  },
  waSendBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
