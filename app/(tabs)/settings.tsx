import { Icon } from "@/components/common/Icon";
import { STORAGE_KEYS } from "@/constants/storage";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/constants/theme";
import { setStoredUserName } from "@/mock/mockStore";
import { StorageService } from "@/services/storage.service";
import { useAppSelector } from "@/store/hooks";
import { logout, setUser } from "@/store/slices/authSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useDispatch } from "react-redux";

interface SettingItem {
  icon: string;
  title: string;
  color: string;
  value?: string | boolean;
  toggle?: boolean;
  onValueChange?: (val: boolean) => void;
  onPress?: () => void;
}

interface SettingSection {
  title: string;
  items: SettingItem[];
}

export default function SettingsScreen() {
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);

  const [isNameModalVisible, setIsNameModalVisible] = useState(false);
  const [newInputName, setNewInputName] = useState(user?.name || "");
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currency, setCurrency] = useState("VND");
  const [isLanguageModalVisible, setIsLanguageModalVisible] = useState(false);
  const [language, setLanguage] = useState("Tiếng Việt");
  const [isClearModalVisible, setIsClearModalVisible] = useState(false);

  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const handleSaveNewName = async () => {
    const trimmed = newInputName.trim() || "Nguyễn Văn Lợi";
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, trimmed);
      setStoredUserName(trimmed);

      dispatch(
        setUser({
          id: 1,
          name: trimmed,
          userName: trimmed.toLowerCase().replace(/\s+/g, ""),
          isAdmin: false,
          categoryCount: 12,
          transactionCount: 10,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })
      );

      setIsNameModalVisible(false);
      Toast.show({
        type: "success",
        text1: "Cập nhật thành công",
        text2: `Tên hiển thị mới: ${trimmed}`,
      });
    } catch (e) {
      console.error("Failed to update name", e);
    }
  };

  const handleSwitchUser = async () => {
    await StorageService.clearAllData();
    await AsyncStorage.removeItem(STORAGE_KEYS.USER_NAME);
    queryClient.clear();
    dispatch(logout());
    router.replace("/login");
  };

  const handleConfirmClearAllData = async () => {
    try {
      await StorageService.clearAllData();
      queryClient.clear();
      setIsClearModalVisible(false);
      Toast.show({
        type: "success",
        text1: "Đã xóa toàn bộ dữ liệu",
        text2: "Tất cả lịch sử thu chi đã được làm sạch",
      });
    } catch (e) {
      console.error("Failed to clear data", e);
      Toast.show({
        type: "error",
        text1: "Lỗi",
        text2: "Không thể xóa dữ liệu, vui lòng thử lại",
      });
    }
  };

  const sections: SettingSection[] = [
    {
      title: "Tài khoản",
      items: [
        {
          icon: "edit-3",
          title: "Đổi tên hiển thị",
          color: COLORS.primaryDark,
          value: user?.name,
          onPress: () => {
            setNewInputName(user?.name || "");
            setIsNameModalVisible(true);
          },
        },
        {
          icon: "bell",
          title: "Thông báo",
          color: COLORS.warning,
          toggle: true,
          value: isNotificationEnabled,
          onValueChange: setIsNotificationEnabled,
        },
        {
          icon: "globe",
          title: "Ngôn ngữ",
          color: COLORS.info,
          value: language,
          onPress: () => setIsLanguageModalVisible(true),
        },
      ],
    },
    {
      title: "Giao diện & Tùy chọn",
      items: [
        {
          icon: "moon",
          title: "Chế độ tối",
          color: "#8b5cf6",
          toggle: true,
          value: isDarkMode,
          onValueChange: setIsDarkMode,
        },
        {
          icon: "dollar-sign",
          title: "Tiền tệ",
          color: COLORS.success,
          value: currency,
          onPress: () => setCurrency(currency === "VND" ? "USD" : "VND"),
        },
      ],
    },
    {
      title: "Quản lý dữ liệu",
      items: [
        {
          icon: "download",
          title: "Xuất dữ liệu (CSV/PDF)",
          color: COLORS.info,
          onPress: () =>
            Toast.show({
              type: "info",
              text1: "Xuất dữ liệu",
              text2: "Tính năng xuất báo cáo đang được hoàn thiện",
            }),
        },
        {
          icon: "refresh-cw",
          title: "Xóa bộ nhớ đệm",
          color: COLORS.warning,
          onPress: () =>
            Toast.show({
              type: "success",
              text1: "Đã làm sạch bộ nhớ đệm",
            }),
        },
        {
          icon: "trash-2",
          title: "Xóa toàn bộ dữ liệu",
          color: COLORS.danger,
          onPress: () => setIsClearModalVisible(true),
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Title */}
      <View style={styles.header}>
        <Text style={styles.title}>Cài đặt</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitial}>
              {(user?.name || "L").charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={styles.profileInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.profileName}>
                {user?.name || "Nguyễn Văn Lợi"}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setNewInputName(user?.name || "");
                  setIsNameModalVisible(true);
                }}
              >
                <Icon name="edit-2" size={16} color={COLORS.primaryDark} />
              </TouchableOpacity>
            </View>
            <Text style={styles.profileEmail}>
              Thành viên sử dụng trên thiết bị
            </Text>
          </View>
        </View>

        {/* Setting Section Groups */}
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.cardGroup}>
              {section.items.map((item, index) => (
                <View key={item.title}>
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={item.onPress}
                    disabled={item.toggle}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[
                        styles.menuIconBox,
                        { backgroundColor: item.color + "15" },
                      ]}
                    >
                      <Icon name={item.icon} size={18} color={item.color} />
                    </View>
                    <Text
                      style={[
                        styles.menuTitle,
                        item.color === COLORS.danger && { color: COLORS.danger },
                      ]}
                    >
                      {item.title}
                    </Text>

                    {item.toggle ? (
                      <Switch
                        value={Boolean(item.value)}
                        onValueChange={item.onValueChange}
                        trackColor={{ true: COLORS.primary }}
                      />
                    ) : (
                      <View style={styles.menuRight}>
                        {item.value && (
                          <Text style={styles.menuValue}>
                            {String(item.value)}
                          </Text>
                        )}
                        <Icon
                          name="chevron-right"
                          size={18}
                          color={COLORS.gray[400]}
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                  {index < section.items.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Change Account / Reset Name Button */}
        <View>
          <TouchableOpacity
            style={styles.switchUserBtn}
            activeOpacity={0.8}
            onPress={handleSwitchUser}
          >
            <Icon name="user-check" size={18} color={COLORS.primaryDark} />
            <Text style={styles.switchUserBtnText}>Đổi sang tên khác</Text>
          </TouchableOpacity>

          <Text style={styles.versionText}>Expense Tracker • Phiên bản 2.0</Text>
        </View>
      </ScrollView>

      {/* Edit Name Modal */}
      <Modal
        visible={isNameModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsNameModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Đổi Tên Hiển Thị</Text>
              <TouchableOpacity
                onPress={() => setIsNameModalVisible(false)}
              >
                <Icon name="x" size={22} color={COLORS.text} />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalLabel}>Nhập tên mới của bạn:</Text>
            <TextInput
              style={styles.modalInput}
              value={newInputName}
              onChangeText={setNewInputName}
              placeholder="Nhập tên..."
              placeholderTextColor={COLORS.gray[400]}
              autoFocus
            />

            <TouchableOpacity
              style={styles.saveNameBtn}
              activeOpacity={0.85}
              onPress={handleSaveNewName}
            >
              <Text style={styles.saveNameBtnText}>Lưu thay đổi</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Language Modal */}
      <Modal
        visible={isLanguageModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsLanguageModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Chọn Ngôn ngữ</Text>
              <TouchableOpacity
                onPress={() => setIsLanguageModalVisible(false)}
              >
                <Icon name="x" size={22} color={COLORS.text} />
              </TouchableOpacity>
            </View>

            {["Tiếng Việt", "English", "日本語", "Français"].map((lang) => (
              <TouchableOpacity
                key={lang}
                style={styles.langItem}
                onPress={() => {
                  setLanguage(lang);
                  setIsLanguageModalVisible(false);
                }}
              >
                <Text
                  style={[
                    styles.langText,
                    language === lang && styles.langTextActive,
                  ]}
                >
                  {lang}
                </Text>
                {language === lang && (
                  <Icon name="check" size={18} color={COLORS.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Confirm Clear All Data Modal */}
      <Modal
        visible={isClearModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsClearModalVisible(false)}
      >
        <View style={styles.modalOverlayCenter}>
          <View style={styles.alertCard}>
            <View style={styles.alertIconBox}>
              <Icon name="trash-2" size={28} color={COLORS.danger} />
            </View>

            <Text style={styles.alertTitle}>Xóa Toàn Bộ Dữ Liệu?</Text>
            <Text style={styles.alertDesc}>
              Hành động này sẽ xóa sạch tất cả lịch sử giao dịch thu chi và khôi
              phục ứng dụng về trạng thái ban đầu. Bạn có chắc chắn không?
            </Text>

            <View style={styles.alertBtnRow}>
              <TouchableOpacity
                style={styles.cancelAlertBtn}
                onPress={() => setIsClearModalVisible(false)}
              >
                <Text style={styles.cancelAlertBtnText}>Hủy bỏ</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmClearBtn}
                activeOpacity={0.85}
                onPress={handleConfirmClearAllData}
              >
                <Text style={styles.confirmClearBtnText}>Xóa tất cả</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xs,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
    borderRadius: RADIUS.xl,
    gap: SPACING.md,
    ...SHADOWS.sm,
    borderWidth: 1,
    borderColor: COLORS.gray[100],
  },
  avatarCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.primaryDark,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarInitial: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: "900",
  },
  profileInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },
  profileEmail: {
    fontSize: 13,
    color: COLORS.gray[500],
    marginTop: 2,
  },
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.gray[400],
    textTransform: "uppercase",
    marginBottom: SPACING.xs + 2,
    marginLeft: 4,
    letterSpacing: 0.5,
  },
  cardGroup: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    overflow: "hidden",
    ...SHADOWS.sm,
    borderWidth: 1,
    borderColor: COLORS.gray[100],
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: SPACING.md,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
    flex: 1,
  },
  menuRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  menuValue: {
    fontSize: 14,
    color: COLORS.gray[500],
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray[100],
    marginLeft: 36 + SPACING.md + SPACING.md,
  },
  switchUserBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: SPACING.sm,
    padding: SPACING.md,
    backgroundColor: COLORS.primaryLight,
    marginHorizontal: SPACING.lg,
    borderRadius: RADIUS.lg,
    gap: 8,
  },
  switchUserBtnText: {
    color: COLORS.primaryDark,
    fontWeight: "800",
    fontSize: 15,
  },
  versionText: {
    textAlign: "center",
    marginTop: SPACING.lg,
    color: COLORS.gray[400],
    fontSize: 12,
    fontWeight: "500",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    padding: SPACING.lg,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },
  modalLabel: {
    fontSize: 14,
    color: COLORS.gray[600],
    marginBottom: SPACING.xs,
  },
  modalInput: {
    backgroundColor: COLORS.gray[50],
    borderWidth: 1.5,
    borderColor: COLORS.gray[200],
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    height: 50,
    fontSize: 15,
    color: COLORS.text,
    fontWeight: "600",
    marginBottom: SPACING.lg,
  },
  saveNameBtn: {
    backgroundColor: COLORS.primaryDark,
    height: 50,
    borderRadius: RADIUS.lg,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.primary,
  },
  saveNameBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "800",
  },
  langItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[100],
  },
  langText: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: "500",
  },
  langTextActive: {
    color: COLORS.primaryDark,
    fontWeight: "800",
  },
  modalOverlayCenter: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },
  alertCard: {
    width: "100%",
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    alignItems: "center",
    ...SHADOWS.md,
  },
  alertIconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.danger + "15",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  alertDesc: {
    fontSize: 13,
    color: COLORS.gray[500],
    textAlign: "center",
    lineHeight: 19,
    marginBottom: SPACING.lg,
  },
  alertBtnRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  cancelAlertBtn: {
    flex: 1,
    height: 48,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.gray[100],
    justifyContent: "center",
    alignItems: "center",
  },
  cancelAlertBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.gray[600],
  },
  confirmClearBtn: {
    flex: 1,
    height: 48,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.sm,
  },
  confirmClearBtnText: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.white,
  },
});
