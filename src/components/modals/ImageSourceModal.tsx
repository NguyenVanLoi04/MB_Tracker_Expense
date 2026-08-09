import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { COLORS, DARK_COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { Icon } from "../common/Icon";
import { useSettings } from "../../context/SettingsContext";
import { ELanguage } from "../../enums/settings";

interface ImageSourceModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (source: "camera" | "gallery") => void;
}

export const ImageSourceModal = ({ visible, onClose, onSelect }: ImageSourceModalProps) => {
  const { isDarkMode, language } = useSettings();
  const themeColors = isDarkMode ? DARK_COLORS : COLORS;

  const isEn = language === ELanguage.ENGLISH;
  
  const translations = {
    title: isEn ? "Select Image Source" : "Chọn nguồn ảnh",
    subtitle: isEn 
      ? "Take a photo of the receipt or select an image from your library." 
      : "Hãy chụp ảnh mới hoặc chọn một ảnh hóa đơn từ thư viện của bạn.",
    camera: isEn ? "Take Photo" : "Chụp ảnh",
    cameraDesc: isEn ? "Use camera" : "Sử dụng máy ảnh",
    gallery: isEn ? "Library" : "Thư viện",
    galleryDesc: isEn ? "Choose existing" : "Chọn ảnh có sẵn",
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={FadeIn.duration(200)} style={styles.overlay}>
          <TouchableWithoutFeedback>
            <Animated.View
              entering={SlideInDown.duration(300).springify()}
              style={[styles.container, { backgroundColor: themeColors.white }]}
            >
              {/* Top accent drag indicator */}
              <View style={[styles.dragIndicator, { backgroundColor: themeColors.gray[200] }]} />

              <View style={styles.header}>
                <Text style={[styles.title, { color: themeColors.text }]}>{translations.title}</Text>
                <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: themeColors.gray[100] }]}>
                  <Icon name="x" size={18} color={themeColors.text} />
                </TouchableOpacity>
              </View>

              <Text style={[styles.subtitle, { color: themeColors.gray[500] }]}>
                {translations.subtitle}
              </Text>

              <View style={styles.optionsContainer}>
                <TouchableOpacity
                  style={[
                    styles.optionCard,
                    {
                      borderColor: isDarkMode ? "rgba(16, 185, 129, 0.2)" : themeColors.primary + "30",
                      backgroundColor: isDarkMode ? "rgba(16, 185, 129, 0.05)" : themeColors.primary + "05",
                    }
                  ]}
                  onPress={() => {
                    onClose();
                    setTimeout(() => onSelect("camera"), 100);
                  }}
                  activeOpacity={0.8}
                >
                  <View style={[styles.iconContainer, { backgroundColor: themeColors.primary + "15" }]}>
                    <Icon name="camera" size={26} color={themeColors.primary} />
                  </View>
                  <Text style={[styles.optionTitle, { color: themeColors.text }]}>{translations.camera}</Text>
                  <Text style={[styles.optionDescription, { color: themeColors.gray[500] }]}>{translations.cameraDesc}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.optionCard,
                    {
                      borderColor: isDarkMode ? "rgba(14, 165, 233, 0.2)" : themeColors.info + "30",
                      backgroundColor: isDarkMode ? "rgba(14, 165, 233, 0.05)" : themeColors.info + "05",
                    }
                  ]}
                  onPress={() => {
                    onClose();
                    setTimeout(() => onSelect("gallery"), 100);
                  }}
                  activeOpacity={0.8}
                >
                  <View style={[styles.iconContainer, { backgroundColor: themeColors.info + "15" }]}>
                    <Icon name="image" size={26} color={themeColors.info} />
                  </View>
                  <Text style={[styles.optionTitle, { color: themeColors.text }]}>{translations.gallery}</Text>
                  <Text style={[styles.optionDescription, { color: themeColors.gray[500] }]}>{translations.galleryDesc}</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </TouchableWithoutFeedback>
        </Animated.View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.6)", // Sleek slate-950 backdrop overlay
    justifyContent: "flex-end",
  },
  container: {
    borderTopLeftRadius: RADIUS.xl, // Premium rounded top corner (xl is maximum defined)
    borderTopRightRadius: RADIUS.xl,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxl + 24, // Extra safe space for bottom bar
    ...SHADOWS.lg,
    alignItems: "center",
  },
  dragIndicator: {
    width: 48,
    height: 5,
    borderRadius: 2.5,
    marginBottom: SPACING.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  subtitle: {
    fontSize: 14,
    width: "100%",
    marginBottom: SPACING.xl,
    lineHeight: 20,
    fontWeight: "500",
  },
  optionsContainer: {
    flexDirection: "row",
    gap: SPACING.md,
    width: "100%",
  },
  optionCard: {
    flex: 1,
    borderRadius: RADIUS.xl,
    paddingVertical: SPACING.xl + 4,
    paddingHorizontal: SPACING.md,
    alignItems: "center",
    borderWidth: 1.5,
    ...SHADOWS.sm,
  },
  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 2,
  },
  optionDescription: {
    fontSize: 12,
    fontWeight: "500",
    textAlign: "center",
  },
});
