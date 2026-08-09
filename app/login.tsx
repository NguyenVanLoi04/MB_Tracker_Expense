import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { Icon } from "../src/components/common/Icon";
import { STORAGE_KEYS } from "../src/constants/storage";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../src/constants/theme";
import { setStoredUserName } from "../src/mock/mockStore";
import { RootState } from "../src/store";
import { setToken, setUser } from "../src/store/slices/authSlice";

const SUGGESTED_NAMES = ["Nguyễn Văn Lợi", "Bảo Nam", "Thu Trang"];

const APP_FEATURES = [
  { icon: "zap", title: "Vào nhanh", desc: "Không cần mật khẩu" },
  { icon: "bar-chart-2", title: "Báo cáo", desc: "Trực quan 7 ngày" },
  { icon: "shield", title: "Bảo mật", desc: "Lưu trên thiết bị" },
];

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const [name, setName] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);

  React.useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(tabs)");
    }
  }, [isAuthenticated, router]);

  const handleStart = async (selectedName?: string) => {
    const finalName = (selectedName || name).trim() || "Nguyễn Văn Lợi";
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, finalName);
      await AsyncStorage.setItem(STORAGE_KEYS.USER_TOKEN, "mock_session_token");
      setStoredUserName(finalName);

      dispatch(
        setUser({
          id: 1,
          name: finalName,
          userName: finalName.toLowerCase().replace(/\s+/g, ""),
          isAdmin: false,
          categoryCount: 12,
          transactionCount: 10,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })
      );
      dispatch(setToken("mock_session_token"));

      Toast.show({
        type: "success",
        text1: "Chào mừng " + finalName + "!",
        text2: "Chúc bạn có trải nghiệm quản lý tài chính tuyệt vời",
      });

      router.replace("/(tabs)");
    } catch (e) {
      console.error("Failed to save name", e);
    }
  };

  const initialChar = name.trim() ? name.trim().charAt(0).toUpperCase() : "";

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.outerContainer}>
          {/* Ambient Background Glow Circles */}
          <View style={styles.ambientCircleTop} />
          <View style={styles.ambientCircleBottom} />

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {/* Hero Header Section */}
            <View style={styles.header}>
              {/* Brand Logo Container */}
              <View style={styles.logoRingOuter}>
                <View style={styles.logoRingMiddle}>
                  <View style={styles.logoRingInner}>
                    <Icon name="wallet" size={40} color={COLORS.white} />
                  </View>
                </View>
              </View>

              <View style={styles.versionBadge}>
                <View style={styles.versionDot} />
                <Text style={styles.versionText}>EXPENSE TRACKER v2.0</Text>
              </View>

              <Text style={styles.heroTitle}>Quản Lý Chi Tiêu</Text>
              <Text style={styles.heroSubtitle}>
                Kiểm soát tài chính thông minh • Tối ưu thu chi mỗi ngày
              </Text>

              {/* Feature Highlights Bar */}
              {/* <View style={styles.featuresRow}>
                {APP_FEATURES.map((feat) => (
                  <View key={feat.title} style={styles.featureItem}>
                    <View style={styles.featureIconBg}>
                      <Icon name={feat.icon} size={14} color={COLORS.primaryDark} />
                    </View>
                    <Text style={styles.featureTitle}>{feat.title}</Text>
                    <Text style={styles.featureDesc}>{feat.desc}</Text>
                  </View>
                ))}
              </View> */}
            </View>

            {/* Glassmorphic Form Container Card */}
            <View style={styles.cardContainer}>
              <View style={styles.cardTopAccent} />

              {/* Card Header & Avatar Live Preview */}
              <View style={styles.cardHeader}>
                <View style={styles.cardHeaderTextGroup}>
                  <Text style={styles.cardTitle}>Nhập tên của bạn</Text>
                  <Text style={styles.cardSubtitle}>
                    {name.trim()
                      ? `Xin chào, ${name.trim()}!`
                      : "Dùng để cá nhân hóa tài khoản"}
                  </Text>
                </View>

                {/* Avatar Badge */}
                <View style={styles.avatarPreview}>
                  {initialChar ? (
                    <Text style={styles.avatarChar}>{initialChar}</Text>
                  ) : (
                    <Icon name="user" size={20} color={COLORS.white} />
                  )}
                  {name.trim().length > 0 && (
                    <View style={styles.checkBadge}>
                      <Icon name="check" size={10} color={COLORS.white} />
                    </View>
                  )}
                </View>
              </View>

              {/* Text Input Box */}
              <View
                style={[
                  styles.inputContainer,
                  isInputFocused && styles.inputContainerFocused,
                ]}
              >
                <View
                  style={[
                    styles.inputIconBox,
                    isInputFocused && styles.inputIconBoxFocused,
                  ]}
                >
                  <Icon
                    name="user"
                    size={20}
                    color={isInputFocused ? COLORS.primaryDark : COLORS.gray[400]}
                  />
                </View>

                <TextInput
                  style={styles.textInput}
                  placeholder="Ví dụ: Nguyễn Văn Lợi"
                  placeholderTextColor={COLORS.gray[400]}
                  value={name}
                  onChangeText={setName}
                  onFocus={() => setIsInputFocused(true)}
                  onBlur={() => setIsInputFocused(false)}
                  returnKeyType="done"
                  onSubmitEditing={() => handleStart()}
                />

                {name.length > 0 && (
                  <TouchableOpacity
                    style={styles.clearBtn}
                    onPress={() => setName("")}
                  >
                    <Icon name="x-circle" size={18} color={COLORS.gray[400]} />
                  </TouchableOpacity>
                )}
              </View>

              {/* Quick Select Suggestion Chips */}
              <View style={styles.suggestionSection}>
                <Text style={styles.suggestionTitle}>Gợi ý tên nhanh:</Text>
                <View style={styles.chipList}>
                  {SUGGESTED_NAMES.map((sName) => {
                    const isSelected = name === sName;
                    return (
                      <TouchableOpacity
                        key={sName}
                        activeOpacity={0.8}
                        style={[
                          styles.chip,
                          isSelected && styles.chipSelected,
                        ]}
                        onPress={() => {
                          setName(sName);
                          handleStart(sName);
                        }}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            isSelected && styles.chipTextSelected,
                          ]}
                        >
                          {sName}
                        </Text>
                        {isSelected && (
                          <Icon name="check" size={14} color={COLORS.primaryDark} />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Primary Action Button */}
              <TouchableOpacity
                style={styles.actionButton}
                activeOpacity={0.85}
                onPress={() => handleStart()}
              >
                <Text style={styles.actionButtonText}>Bắt đầu ngay</Text>
                <View style={styles.actionButtonIconBg}>
                  <Icon name="arrow-right" size={18} color={COLORS.primaryDark} />
                </View>
              </TouchableOpacity>

              {/* Privacy Footer */}
              <View style={styles.privacyNote}>
                <Icon name="shield-check" size={16} color={COLORS.primaryDark} />
                <Text style={styles.privacyText}>
                  Dữ liệu riêng tư • Lưu an toàn trên máy của bạn
                </Text>
              </View>
            </View>

            {/* Bottom Copyright */}
            <Text style={styles.copyrightText}>
              Expense Tracker © 2026 • Thiết kế hiện đại & tối giản
            </Text>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  outerContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    position: "relative",
  },
  ambientCircleTop: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: COLORS.primaryLight,
    opacity: 0.7,
  },
  ambientCircleBottom: {
    position: "absolute",
    bottom: -80,
    left: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "rgba(99, 102, 241, 0.08)",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: Platform.OS === "android" ? 50 : 30,
    paddingBottom: 40,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  logoRingOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
    ...SHADOWS.primary,
  },
  logoRingMiddle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },
  logoRingInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: COLORS.primaryDark,
    justifyContent: "center",
    alignItems: "center",
  },
  versionBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
    gap: 6,
    ...SHADOWS.sm,
  },
  versionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.success,
  },
  versionText: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: "900",
    color: COLORS.text,
    letterSpacing: -0.8,
    marginBottom: 6,
  },
  heroSubtitle: {
    fontSize: 13,
    color: COLORS.gray[500],
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 19,
    paddingHorizontal: SPACING.md,
  },
  featuresRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: SPACING.lg,
    width: "100%",
  },
  featureItem: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    padding: SPACING.sm + 2,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.gray[100],
    ...SHADOWS.sm,
  },
  featureIconBg: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
  },
  featureDesc: {
    fontSize: 10,
    color: COLORS.gray[400],
    fontWeight: "500",
    marginTop: 2,
    textAlign: "center",
  },
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    ...SHADOWS.md,
    borderWidth: 1,
    borderColor: COLORS.gray[100],
    position: "relative",
    overflow: "hidden",
  },
  cardTopAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: COLORS.primaryDark,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  cardHeaderTextGroup: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },
  cardSubtitle: {
    fontSize: 13,
    color: COLORS.gray[500],
    marginTop: 2,
    fontWeight: "600",
  },
  avatarPreview: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primaryDark,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    ...SHADOWS.sm,
  },
  avatarChar: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "900",
  },
  checkBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.success,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray[50],
    borderWidth: 1.5,
    borderColor: COLORS.gray[200],
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.sm + 4,
    height: 56,
    marginBottom: SPACING.lg,
  },
  inputContainerFocused: {
    borderColor: COLORS.primaryDark,
    backgroundColor: COLORS.white,
  },
  inputIconBox: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.gray[200] + "60",
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.sm,
  },
  inputIconBoxFocused: {
    backgroundColor: COLORS.primaryLight,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    fontWeight: "700",
    height: "100%",
  },
  clearBtn: {
    padding: 4,
  },
  suggestionSection: {
    marginBottom: SPACING.lg,
  },
  suggestionTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.gray[400],
    textTransform: "uppercase",
    marginBottom: SPACING.xs + 2,
    letterSpacing: 0.5,
  },
  chipList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.gray[100],
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  chipSelected: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primaryDark,
  },
  chipText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.gray[600],
  },
  chipTextSelected: {
    color: COLORS.primaryDark,
    fontWeight: "800",
  },
  actionButton: {
    backgroundColor: COLORS.primaryDark,
    height: 56,
    borderRadius: RADIUS.lg,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    ...SHADOWS.primary,
  },
  actionButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "800",
  },
  actionButtonIconBg: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
  },
  privacyNote: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: SPACING.md,
  },
  privacyText: {
    fontSize: 12,
    color: COLORS.gray[500],
    fontWeight: "600",
  },
  copyrightText: {
    textAlign: "center",
    fontSize: 11,
    color: COLORS.gray[400],
    marginTop: SPACING.lg,
    fontWeight: "500",
  },
});
