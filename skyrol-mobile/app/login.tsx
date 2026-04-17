import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { SkyrolLogo } from '@/components/SkyrolLogo';
import { signInWithEmail, signUpWithEmail } from '@/constants/useAuth';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';

type Mode = 'signin' | 'signup';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailErr, setEmailErr] = useState<string | null>(null);
  const [passwordErr, setPasswordErr] = useState<string | null>(null);
  const [formErr, setFormErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isSignUp = mode === 'signup';

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)' as any);
  };

  const validate = (): boolean => {
    let ok = true;
    setEmailErr(null);
    setPasswordErr(null);
    setFormErr(null);
    if (!email.includes('@') || email.trim().length < 5) {
      setEmailErr(t('invalidEmail'));
      ok = false;
    }
    if (password.length < 6) {
      setPasswordErr(t('shortPassword'));
      ok = false;
    }
    return ok;
  };

  const submit = async () => {
    if (!validate()) {
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    setLoading(true);
    try {
      if (isSignUp) {
        await signUpWithEmail(email.trim(), password);
        setEmailSent(true);
      } else {
        await signInWithEmail(email.trim(), password);
      }
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e: any) {
      setFormErr(e?.message || t('authError'));
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (next: Mode) => {
    if (mode === next) return;
    if (Platform.OS !== 'web') Haptics.selectionAsync();
    setMode(next);
    setEmailErr(null);
    setPasswordErr(null);
    setFormErr(null);
    setEmailSent(false);
  };

  if (emailSent) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top + 40 }]}>
        <Animated.View entering={FadeIn.duration(400)} style={styles.emailSent}>
          <View style={[styles.emailIconCircle, { backgroundColor: theme.iconBg }]}>
            <Ionicons name="mail-outline" size={32} color={Colors.coral[500]} />
          </View>
          <Text style={[styles.emailTitle, { color: theme.text }]}>{t('checkEmail')}</Text>
          <Text style={[styles.emailSub, { color: theme.textMuted }]}>{t('checkEmailSub')}</Text>
          <Pressable
            onPress={() => {
              setEmailSent(false);
              setMode('signin');
            }}
            style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.9 }]}>
            <Text style={styles.primaryBtnText}>{t('continue')}</Text>
          </Pressable>
        </Animated.View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 32 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* Top bar: close + brand mark */}
        <View style={styles.topBar}>
          <Pressable
            onPress={close}
            hitSlop={10}
            style={({ pressed }) => [styles.closeBtn, { backgroundColor: theme.iconBg }, pressed && { opacity: 0.7 }]}>
            <Ionicons name="close" size={20} color={theme.text} />
          </Pressable>
          <View style={styles.brandMark}>
            <SkyrolLogo size={22} />
            <Text style={[styles.brandName, { color: theme.text }]}>Skyrol</Text>
          </View>
          <View style={{ width: 36 }} />
        </View>

        {/* Title */}
        <Animated.View entering={FadeIn.duration(350)} style={styles.titleBlock}>
          <Text style={[styles.title, { color: theme.text }]}>
            {isSignUp ? t('createAccount') : t('welcomeBack')}
          </Text>
          <Text style={[styles.sub, { color: theme.textMuted }]}>
            {t('loginWhy')}
          </Text>
        </Animated.View>

        {/* Segmented toggle */}
        <Animated.View
          entering={FadeInDown.delay(80).duration(300)}
          style={[styles.segment, { backgroundColor: theme.iconBg }]}>
          <Pressable
            onPress={() => switchMode('signin')}
            style={[styles.segmentBtn, !isSignUp && [styles.segmentActive, { backgroundColor: theme.card, shadowColor: theme.shadow }]]}>
            <Text style={[styles.segmentText, { color: theme.textMuted }, !isSignUp && { color: theme.text }]}>
              {t('signInCta')}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => switchMode('signup')}
            style={[styles.segmentBtn, isSignUp && [styles.segmentActive, { backgroundColor: theme.card, shadowColor: theme.shadow }]]}>
            <Text style={[styles.segmentText, { color: theme.textMuted }, isSignUp && { color: theme.text }]}>
              {t('signUpCta')}
            </Text>
          </Pressable>
        </Animated.View>

        {/* Why sign in (only visible on signup mode) */}
        {isSignUp && (
          <Animated.View
            entering={FadeIn.duration(250)}
            style={[styles.whyCard, { backgroundColor: Colors.coral[50] }]}>
            {[t('loginWhyBullet1'), t('loginWhyBullet2'), t('loginWhyBullet3')].map((line) => (
              <View key={line} style={styles.whyRow}>
                <View style={styles.whyDot}>
                  <Ionicons name="checkmark" size={11} color={Colors.white} />
                </View>
                <Text style={styles.whyText}>{line}</Text>
              </View>
            ))}
          </Animated.View>
        )}

        {/* Email */}
        <Animated.View entering={FadeInDown.delay(120).duration(300)} style={styles.fieldBlock}>
          <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>{t('email')}</Text>
          <View style={[
            styles.fieldBox,
            { backgroundColor: theme.card, borderColor: theme.separator, shadowColor: theme.shadow },
            emailErr && styles.fieldBoxError,
          ]}>
            <Ionicons name="mail-outline" size={18} color={emailErr ? Colors.coral[500] : theme.textMuted} />
            <TextInput
              value={email}
              onChangeText={(v) => { setEmail(v); if (emailErr) setEmailErr(null); if (formErr) setFormErr(null); }}
              placeholder="you@example.com"
              placeholderTextColor={theme.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              style={[styles.fieldInput, { color: theme.text }]}
            />
          </View>
          {emailErr && <Text style={styles.fieldErrText}>{emailErr}</Text>}
        </Animated.View>

        {/* Password */}
        <Animated.View entering={FadeInDown.delay(160).duration(300)} style={styles.fieldBlock}>
          <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>{t('password')}</Text>
          <View style={[
            styles.fieldBox,
            { backgroundColor: theme.card, borderColor: theme.separator, shadowColor: theme.shadow },
            passwordErr && styles.fieldBoxError,
          ]}>
            <Ionicons name="lock-closed-outline" size={18} color={passwordErr ? Colors.coral[500] : theme.textMuted} />
            <TextInput
              value={password}
              onChangeText={(v) => { setPassword(v); if (passwordErr) setPasswordErr(null); if (formErr) setFormErr(null); }}
              placeholder={isSignUp ? t('passwordHint') : '••••••••'}
              placeholderTextColor={theme.textMuted}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="go"
              onSubmitEditing={submit}
              style={[styles.fieldInput, { color: theme.text }]}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={10}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={18} color={theme.textMuted} />
            </Pressable>
          </View>
          {passwordErr && <Text style={styles.fieldErrText}>{passwordErr}</Text>}
        </Animated.View>

        {/* Form error (server-side, generic) */}
        {formErr && (
          <View style={styles.formErrRow}>
            <Ionicons name="alert-circle" size={14} color={Colors.coral[500]} />
            <Text style={styles.formErrText}>{formErr}</Text>
          </View>
        )}

        {/* Primary action */}
        <Animated.View entering={FadeInDown.delay(200).duration(300)}>
          <Pressable
            onPress={submit}
            disabled={loading}
            style={({ pressed }) => [
              styles.primaryBtn,
              pressed && { opacity: 0.9 },
              loading && { opacity: 0.6 },
            ]}>
            {loading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <>
                <Text style={styles.primaryBtnText}>
                  {isSignUp ? t('signUpCta') : t('signInCta')}
                </Text>
                <Ionicons name="arrow-forward" size={18} color={Colors.white} />
              </>
            )}
          </Pressable>
        </Animated.View>

        {/* Keep browsing escape */}
        <Pressable onPress={close} style={styles.ghostBtn} hitSlop={8}>
          <Text style={[styles.ghostText, { color: theme.textMuted }]}>{t('keepBrowsing')}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { paddingHorizontal: 24, flexGrow: 1 },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMark: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandName: { fontSize: 16, fontFamily: Fonts.heading.bold, letterSpacing: 0.2 },

  titleBlock: { marginBottom: 20 },
  title: { fontSize: 28, fontFamily: Fonts.heading.bold, marginBottom: 6 },
  sub: { fontSize: 14, fontFamily: Fonts.body.regular, lineHeight: 20 },

  segment: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 12,
    marginBottom: 18,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 9,
  },
  segmentActive: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  segmentText: { fontSize: 14, fontFamily: Fonts.heading.semiBold },

  whyCard: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    gap: 8,
  },
  whyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  whyDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.coral[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyText: { flex: 1, fontSize: 13, fontFamily: Fonts.body.medium, color: Colors.coral[800] },

  fieldBlock: { marginBottom: 14 },
  fieldLabel: {
    fontSize: 12,
    fontFamily: Fonts.heading.semiBold,
    letterSpacing: 0.4,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  fieldBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  fieldBoxError: { borderColor: Colors.coral[500] },
  fieldInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: Fonts.body.medium,
    padding: 0,
  },
  fieldErrText: {
    fontSize: 12,
    fontFamily: Fonts.body.medium,
    color: Colors.coral[500],
    marginTop: 6,
    marginLeft: 2,
  },

  formErrRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 10,
    backgroundColor: Colors.coral[50],
    marginBottom: 14,
  },
  formErrText: { flex: 1, fontSize: 13, fontFamily: Fonts.body.medium, color: Colors.coral[700] },

  primaryBtn: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: Colors.coral[500],
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    shadowColor: Colors.coral[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  primaryBtnText: { color: Colors.white, fontSize: 16, fontFamily: Fonts.heading.semiBold },

  ghostBtn: { alignItems: 'center', paddingVertical: 16 },
  ghostText: { fontSize: 14, fontFamily: Fonts.body.medium, textDecorationLine: 'underline' },

  // email sent state
  emailSent: { alignItems: 'center', paddingHorizontal: 32, gap: 12 },
  emailIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emailTitle: { fontSize: 22, fontFamily: Fonts.heading.bold, textAlign: 'center' },
  emailSub: { fontSize: 14, fontFamily: Fonts.body.regular, textAlign: 'center', lineHeight: 20, marginBottom: 16 },
});
