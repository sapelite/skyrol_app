import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  Linking,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Image } from 'expo-image';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useCartStore, useLineItems } from '@/store/cartStore';
import { WHATSAPP_NUMBER } from '@/lib/constants';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';

const STEPS = ['Cart', 'Details', 'Confirm'];

function formatDate(date: Date | null): string {
  if (!date) return '';
  const d = date.getDate().toString().padStart(2, '0');
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const y = date.getFullYear();
  return `${d}/${m}/${y}`;
}

export default function CheckoutScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { clearCart } = useCartStore();
  const { items, total } = useLineItems();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [arrivalDate, setArrivalDate] = useState<Date | null>(null);
  const [departureDate, setDepartureDate] = useState<Date | null>(null);

  // Android picker state
  const [showArrivalPicker, setShowArrivalPicker] = useState(false);
  const [showDeparturePicker, setShowDeparturePicker] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = 'Required';
    if (!email.trim() || !email.includes('@')) e.email = 'Valid email required';
    if (!phone.trim()) e.phone = 'Required';
    if (!arrivalDate) e.arrival = 'Required';
    if (!departureDate) e.departure = 'Required';
    if (arrivalDate && departureDate && departureDate <= arrivalDate) {
      e.departure = 'Must be after arrival';
    }
    setErrors(e);
    if (Object.keys(e).length > 0 && Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    return Object.keys(e).length === 0;
  };

  const buildMsg = (): string => {
    let m = `Hi Skyrol! I'd like to book:\n\n`;
    m += `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\n`;
    m += `Dates: ${formatDate(arrivalDate)} → ${formatDate(departureDate)}\n\n--- Order ---\n`;
    for (const it of items) {
      const p = it.price !== null ? ` — ${it.price}€` : '';
      const d = it.detail ? ` (${it.detail})` : '';
      m += `${it.isPackItem ? '📦 ' : '• '}${it.label}${d}${p}\n`;
    }
    m += `\nTotal: ${total}€`;
    return m;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMsg())}`;
    Linking.openURL(url)
      .then(() => { clearCart(); router.back(); })
      .catch(() => Alert.alert('Error', 'Could not open WhatsApp'));
  };

  const clearError = (key: string) => {
    if (errors[key]) setErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });
  };

  const onArrivalChange = (_: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') setShowArrivalPicker(false);
    if (date) { setArrivalDate(date); clearError('arrival'); }
  };

  const onDepartureChange = (_: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') setShowDeparturePicker(false);
    if (date) { setDepartureDate(date); clearError('departure'); }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.kav, { backgroundColor: theme.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* Back button */}
        <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: theme.iconBg }]}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </Pressable>

        {/* Header */}
        <Animated.View entering={FadeIn.duration(400)}>
          <Text style={[styles.heading, { color: theme.text }]}>Complete your booking</Text>
          <Text style={[styles.subheading, { color: theme.textMuted }]}>{items.length} items · {total}€ total</Text>
        </Animated.View>

        {/* Progress steps */}
        <Animated.View entering={FadeIn.duration(400)} style={styles.steps}>
          {STEPS.map((label, i) => (
            <View key={label} style={styles.stepRow}>
              <View style={[
                styles.stepCircle,
                i < 1 && styles.stepDone,
                i === 1 && styles.stepActive,
              ]}>
                {i < 1 ? (
                  <Ionicons name="checkmark" size={12} color={Colors.white} />
                ) : (
                  <Text style={[styles.stepNum, i === 1 && styles.stepNumActive]}>{i + 1}</Text>
                )}
              </View>
              <Text style={[styles.stepLabel, i === 1 && styles.stepLabelActive]}>{label}</Text>
              {i < STEPS.length - 1 && <View style={[styles.stepLine, i < 1 && styles.stepLineDone]} />}
            </View>
          ))}
        </Animated.View>

        {/* Order summary card */}
        <Animated.View entering={FadeInDown.delay(100).duration(300)} style={[styles.summaryCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          <Image
            source={require('@/assets/images/temple1.jpg')}
            style={styles.summaryImage}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.summaryBody}>
            <Text style={[styles.summaryTitle, { color: theme.text }]}>Your Bali trip</Text>
            <Text style={[styles.summaryDetail, { color: theme.textMuted }]}>{items.length} services selected</Text>
            <Text style={[styles.summaryTotal, { color: theme.text }]}>{total}€</Text>
          </View>
        </Animated.View>

        {/* Personal details */}
        <Animated.View entering={FadeInDown.delay(200).duration(300)}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>Personal details</Text>
          <View style={[styles.formCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            <Field
              icon="person-outline" label="Full name" value={fullName}
              onChange={(v) => { setFullName(v); clearError('fullName'); }}
              placeholder="John Doe" error={errors.fullName}
            />
            <View style={[styles.sep, { backgroundColor: theme.separator }]} />
            <Field
              icon="mail-outline" label="Email" value={email}
              onChange={(v) => { setEmail(v); clearError('email'); }}
              placeholder="john@example.com" error={errors.email} keyboard="email-address"
            />
            <View style={[styles.sep, { backgroundColor: theme.separator }]} />
            <Field
              icon="call-outline" label="Phone" value={phone}
              onChange={(v) => { setPhone(v); clearError('phone'); }}
              placeholder="+33 6 12 34 56 78" error={errors.phone} keyboard="phone-pad"
            />
          </View>
        </Animated.View>

        {/* Travel dates */}
        <Animated.View entering={FadeInDown.delay(300).duration(300)}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>Travel dates</Text>
          <View style={[styles.formCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            {/* Arrival */}
            <Pressable
              onPress={() => setShowArrivalPicker(true)}
              style={styles.dateField}>
              <View style={styles.fieldRow}>
                <Ionicons name="calendar-outline" size={16} color={errors.arrival ? Colors.coral[500] : theme.textMuted} />
                <Text style={[styles.fieldLabel, { color: theme.textSecondary }, errors.arrival && { color: Colors.coral[500] }]}>Arrival</Text>
                {errors.arrival && <Text style={styles.fieldErr}>{errors.arrival}</Text>}
              </View>
              <Text style={[styles.dateText, { color: theme.text }, !arrivalDate && { color: theme.textMuted }]}>
                {arrivalDate ? formatDate(arrivalDate) : 'Select arrival date'}
              </Text>
            </Pressable>

            {(showArrivalPicker || Platform.OS === 'ios') && (
              <View style={styles.pickerWrap}>
                <DateTimePicker
                  value={arrivalDate || tomorrow}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'compact' : 'default'}
                  minimumDate={tomorrow}
                  onChange={onArrivalChange}
                  accentColor={Colors.coral[500]}
                />
              </View>
            )}

            <View style={[styles.sep, { backgroundColor: theme.separator }]} />

            {/* Departure */}
            <Pressable
              onPress={() => setShowDeparturePicker(true)}
              style={styles.dateField}>
              <View style={styles.fieldRow}>
                <Ionicons name="calendar-outline" size={16} color={errors.departure ? Colors.coral[500] : theme.textMuted} />
                <Text style={[styles.fieldLabel, { color: theme.textSecondary }, errors.departure && { color: Colors.coral[500] }]}>Departure</Text>
                {errors.departure && <Text style={styles.fieldErr}>{errors.departure}</Text>}
              </View>
              <Text style={[styles.dateText, { color: theme.text }, !departureDate && { color: theme.textMuted }]}>
                {departureDate ? formatDate(departureDate) : 'Select departure date'}
              </Text>
            </Pressable>

            {(showDeparturePicker || Platform.OS === 'ios') && (
              <View style={styles.pickerWrap}>
                <DateTimePicker
                  value={departureDate || (arrivalDate ? new Date(arrivalDate.getTime() + 86400000) : tomorrow)}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'compact' : 'default'}
                  minimumDate={arrivalDate || tomorrow}
                  onChange={onDepartureChange}
                  accentColor={Colors.coral[500]}
                />
              </View>
            )}
          </View>

          {arrivalDate && departureDate && (
            <View style={styles.tripLength}>
              <Ionicons name="time-outline" size={14} color={theme.textMuted} />
              <Text style={[styles.tripLengthText, { color: theme.textSecondary }]}>
                {Math.round((departureDate.getTime() - arrivalDate.getTime()) / 86400000)} nights in Bali
              </Text>
            </View>
          )}
        </Animated.View>

        {/* Submit */}
        <Animated.View entering={FadeInDown.delay(400).duration(300)}>
          <Pressable
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.submitBtn,
              pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
            ]}>
            <Ionicons name="logo-whatsapp" size={20} color={Colors.white} />
            <Text style={styles.submitText}>Book via WhatsApp</Text>
          </Pressable>
        </Animated.View>

        <View style={styles.trustRow}>
          <Ionicons name="shield-checkmark-outline" size={13} color={theme.textMuted} />
          <Text style={[styles.trustText, { color: theme.textMuted }]}>Secure · Confirmed within 2 hours</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ icon, label, value, onChange, placeholder, error, keyboard }: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  error?: string;
  keyboard?: 'email-address' | 'phone-pad';
}) {
  const theme = useTheme();
  return (
    <View style={styles.field}>
      <View style={styles.fieldRow}>
        <Ionicons name={icon} size={16} color={error ? Colors.coral[500] : theme.textMuted} />
        <Text style={[styles.fieldLabel, { color: theme.textSecondary }, error && { color: Colors.coral[500] }]}>{label}</Text>
        {error && <Text style={styles.fieldErr}>{error}</Text>}
      </View>
      <TextInput
        style={[styles.fieldInput, { color: theme.text }]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={theme.textMuted}
        keyboardType={keyboard || 'default'}
        autoCapitalize={keyboard === 'email-address' ? 'none' : 'words'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kav: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 20, paddingTop: 12 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.dark[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  heading: {
    fontSize: 26,
    fontFamily: Fonts.heading.bold,
    color: Colors.dark[800],
    marginBottom: 4,
  },
  subheading: {
    fontSize: 15,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
    marginBottom: 24,
  },
  // Steps
  steps: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
    paddingHorizontal: 4,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.dark[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDone: { backgroundColor: Colors.coral[500] },
  stepActive: { backgroundColor: Colors.dark[800] },
  stepNum: { fontSize: 12, fontFamily: Fonts.heading.semiBold, color: Colors.dark[300] },
  stepNumActive: { color: Colors.white },
  stepLabel: { fontSize: 12, fontFamily: Fonts.body.medium, color: Colors.dark[300], marginLeft: 8 },
  stepLabelActive: { color: Colors.dark[800], fontFamily: Fonts.body.semiBold },
  stepLine: { flex: 1, height: 1, backgroundColor: Colors.dark[100], marginHorizontal: 10 },
  stepLineDone: { backgroundColor: Colors.coral[200] },
  // Summary card
  summaryCard: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  summaryImage: { width: '100%', height: 140 },
  summaryBody: { padding: 16 },
  summaryTitle: { fontSize: 17, fontFamily: Fonts.heading.semiBold, color: Colors.dark[800], marginBottom: 2 },
  summaryDetail: { fontSize: 14, fontFamily: Fonts.body.regular, color: Colors.dark[300], marginBottom: 10 },
  summaryTotal: { fontSize: 22, fontFamily: Fonts.heading.bold, color: Colors.dark[800] },
  // Form
  sectionLabel: {
    fontSize: 13,
    fontFamily: Fonts.body.semiBold,
    color: Colors.dark[400],
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  sep: { height: 1, backgroundColor: Colors.dark[50], marginHorizontal: 16 },
  field: { padding: 16 },
  fieldRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  fieldLabel: { fontSize: 12, fontFamily: Fonts.body.medium, color: Colors.dark[400], flex: 1 },
  fieldErr: { fontSize: 11, fontFamily: Fonts.body.semiBold, color: Colors.coral[500] },
  fieldInput: { fontSize: 16, fontFamily: Fonts.body.medium, color: Colors.dark[800], padding: 0 },
  // Date fields
  dateField: { padding: 16 },
  dateText: { fontSize: 16, fontFamily: Fonts.body.medium, color: Colors.dark[800] },
  datePlaceholder: { color: Colors.dark[200] },
  pickerWrap: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    alignItems: Platform.OS === 'ios' ? 'flex-start' : 'center',
  },
  tripLength: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -16,
    marginBottom: 24,
  },
  tripLengthText: {
    fontSize: 14,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[400],
  },
  // Submit
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#25D366',
    paddingVertical: 16,
    borderRadius: 14,
  },
  submitText: { fontSize: 16, fontFamily: Fonts.heading.bold, color: Colors.white },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 16,
  },
  trustText: { fontSize: 12, fontFamily: Fonts.body.regular, color: Colors.dark[300] },
});
