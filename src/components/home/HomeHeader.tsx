import { useUserProfile } from "@/hooks/auth/useUserProfile";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { Icon } from "../common/Icon";

const getTimeGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Buổi sáng tốt lành,";
  if (hour < 18) return "Buổi chiều vui vẻ,";
  return "Buổi tối an lành,";
};

export const HomeHeader = () => {
  const { data: userProfile } = useUserProfile();
  const nameOfUser = userProfile?.data?.name || "Nguyễn Văn Lợi";
  const greeting = getTimeGreeting();

  return (
    <View style={styles.header}>
      {/* Profile Avatar & Greeting */}
      <View style={styles.userInfoRow}>
        <View style={styles.avatarRing}>
          <Text style={styles.avatarText}>
            {nameOfUser.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View>
          <Text style={styles.greetingText}>{greeting}</Text>
          <Text style={styles.userNameText}>{nameOfUser}</Text>
        </View>
      </View>

      {/* Right Bell Notification */}
      <TouchableOpacity activeOpacity={0.8} style={styles.notificationBtn}>
        <Icon name="bell" size={20} color={COLORS.text} />
        <View style={styles.unreadDot} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingTop: Platform.OS === "android" ? 36 : 10,
    paddingBottom: SPACING.sm,
    backgroundColor: COLORS.background,
  },
  userInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm + 4,
  },
  avatarRing: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.primaryDark,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    ...SHADOWS.sm,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "900",
  },
  greetingText: {
    fontSize: 12,
    color: COLORS.gray[500],
    fontWeight: "600",
  },
  userNameText: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  notificationBtn: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.sm,
    borderWidth: 1,
    borderColor: COLORS.gray[100],
    position: "relative",
  },
  unreadDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.danger,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
});
