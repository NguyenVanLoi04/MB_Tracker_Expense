import { useGetDefaultCategory } from "@/hooks/category/useGetDefaultCategory";
import { ETransactionType } from "@/enums/transaction";
import { zodResolver } from "@hookform/resolvers/zod";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { useExpense } from "../../context/ExpenseContext";
import { ITransactionFormData } from "../../interfaces/transaction/interface";
import { transactionSchema } from "../../schemas/transaction/schema";
import { analyzeReceipt, ScanResult } from "../../services/visionService";
import { Icon } from "../common/Icon";
import { CategoryItem } from "../home/CategoryItem";
import { ConfirmScanModal } from "./ConfirmScanModal";
import { ImageSourceModal } from "./ImageSourceModal";

interface AddTransactionModalProps {
  visible: boolean;
  onClose: () => void;
}

export const AddTransactionModal = ({
  visible,
  onClose,
}: AddTransactionModalProps) => {
  const { addTransaction, isCreating } = useExpense();

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ITransactionFormData>({
    resolver: zodResolver(transactionSchema) as any,
    defaultValues: {
      type: ETransactionType.EXPENSE,
      amount: "",
      categoryId: 0,
      note: "",
    },
  });

  const { data: categoryResponse } = useGetDefaultCategory();
  const categoryIncome = categoryResponse?.data?.filter(
    (c) => c.type === ETransactionType.INCOME
  );
  const categoryExpense = categoryResponse?.data?.filter(
    (c) => c.type === ETransactionType.EXPENSE
  );

  const type = watch("type");
  const categoryId = watch("categoryId");

  const [isScanning, setIsScanning] = React.useState(false);
  const [showSourceModal, setShowSourceModal] = React.useState(false);
  const [scannedResult, setScannedResult] = React.useState<{
    data: ScanResult;
    imageUri: string;
  } | null>(null);

  React.useEffect(() => {
    if (visible) {
      reset({
        type: ETransactionType.EXPENSE,
        amount: "",
        categoryId: 0,
        note: "",
      });
    }
  }, [visible, reset]);

  const handleCategoryPress = React.useCallback(
    (id: number) => {
      setValue("categoryId", id);
    },
    [setValue]
  );

  const handleScanReceipt = async (source: "camera" | "gallery") => {
    try {
      let result;
      if (source === "camera") {
        const permissionResult =
          await ImagePicker.requestCameraPermissionsAsync();
        if (permissionResult.granted === false) {
          Toast.show({
            type: "error",
            text1: "Lỗi",
            text2: "Cần cấp quyền truy cập camera!",
          });
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          base64: true,
          quality: 0.8,
        });
      } else {
        const permissionResult =
          await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
          Toast.show({
            type: "error",
            text1: "Lỗi",
            text2: "Cần cấp quyền truy cập thư viện!",
          });
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          base64: true,
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets && result.assets[0].base64) {
        setIsScanning(true);
        const categories = categoryResponse?.data || [];
        const scannedData = await analyzeReceipt(
          result.assets[0].base64,
          categories
        );

        if (scannedData) {
          setScannedResult({
            data: scannedData,
            imageUri: result.assets[0].uri,
          });
        } else {
          Toast.show({
            type: "error",
            text1: "Lỗi",
            text2: "Không thể phân tích hóa đơn.",
          });
        }
      }
    } catch (error) {
      console.error(error);
      Toast.show({
        type: "error",
        text1: "Lỗi",
        text2: "Có lỗi xảy ra khi phân tích hóa đơn.",
      });
    } finally {
      setIsScanning(false);
    }
  };

  const onSubmit: SubmitHandler<ITransactionFormData> = async (data) => {
    const amountNum = Number(data.amount);
    if (isNaN(amountNum)) return;

    try {
      await addTransaction({
        amount: amountNum,
        categoryId: data.categoryId,
        note: data.note,
        transactionDate: new Date().toISOString(),
        type: data.type,
      });

      onClose();
    } catch (error) {
      console.log("Transaction creation failed:", error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.modalOverlay}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Icon name="x" size={22} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Thêm giao dịch</Text>
            <View style={{ width: 44 }} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          >
            {/* AI Scan Banner */}
            <TouchableOpacity
              style={styles.scanBanner}
              onPress={() => setShowSourceModal(true)}
              disabled={isScanning}
              activeOpacity={0.85}
            >
              <View style={styles.scanBannerLeft}>
                <View style={styles.scanBannerIconBg}>
                  {isScanning ? (
                    <ActivityIndicator size="small" color={COLORS.primaryDark} />
                  ) : (
                    <Icon name="scan" size={22} color={COLORS.primaryDark} />
                  )}
                </View>
                <View>
                  <Text style={styles.scanBannerTitle}>
                    {isScanning
                      ? "Đang phân tích..."
                      : "Quét hóa đơn thông minh"}
                  </Text>
                  <Text style={styles.scanBannerSub}>
                    {isScanning
                      ? "Vui lòng đợi giây lát"
                      : "Tự động điền thông tin chi tiêu"}
                  </Text>
                </View>
              </View>
              {!isScanning && (
                <Icon name="chevron-right" size={18} color={COLORS.primaryDark} />
              )}
            </TouchableOpacity>

            {/* Type Selector */}
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  type === ETransactionType.EXPENSE &&
                    styles.typeButtonActiveExpense,
                ]}
                onPress={() => {
                  setValue("type", ETransactionType.EXPENSE);
                  setValue("categoryId", 0);
                }}
              >
                <Text
                  style={[
                    styles.typeText,
                    type === ETransactionType.EXPENSE && styles.typeTextActive,
                  ]}
                >
                  Khoản chi
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.typeButton,
                  type === ETransactionType.INCOME &&
                    styles.typeButtonActiveIncome,
                ]}
                onPress={() => {
                  setValue("type", ETransactionType.INCOME);
                  setValue("categoryId", 0);
                }}
              >
                <Text
                  style={[
                    styles.typeText,
                    type === ETransactionType.INCOME && styles.typeTextActive,
                  ]}
                >
                  Khoản thu
                </Text>
              </TouchableOpacity>
            </View>

            {/* Amount Field */}
            <View style={styles.inputSection}>
              <Text style={styles.label}>Số tiền</Text>
              <View style={styles.amountInputContainer}>
                <Controller
                  control={control}
                  name="amount"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={styles.amountInput}
                      placeholder="0"
                      placeholderTextColor={COLORS.gray[300]}
                      keyboardType="numeric"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />
                <Text style={styles.currencySymbol}>đ</Text>
              </View>
              {errors.amount && (
                <Text style={styles.errorText}>{errors.amount.message}</Text>
              )}
            </View>

            {/* Categories Grid */}
            <View style={styles.inputSection}>
              <Text style={styles.label}>Danh mục</Text>
              <View style={styles.categoryGrid}>
                {type === ETransactionType.EXPENSE
                  ? categoryExpense?.map((cat) => (
                      <CategoryItem
                        key={cat.id}
                        category={cat}
                        isActive={categoryId === cat.id}
                        onPress={() => handleCategoryPress(cat.id)}
                      />
                    ))
                  : categoryIncome?.map((cat) => (
                      <CategoryItem
                        key={cat.id}
                        category={cat}
                        isActive={categoryId === cat.id}
                        onPress={() => handleCategoryPress(cat.id)}
                      />
                    ))}
              </View>
              {errors.categoryId && (
                <Text style={styles.errorText}>{errors.categoryId.message}</Text>
              )}
            </View>

            {/* Note Field */}
            <View style={styles.inputSection}>
              <Text style={styles.label}>Ghi chú</Text>
              <Controller
                control={control}
                name="note"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={styles.noteInput}
                    placeholder="Nhập ghi chú chi tiêu..."
                    placeholderTextColor={COLORS.gray[400]}
                    value={value}
                    onChangeText={onChange}
                    multiline
                  />
                )}
              />
              {errors.note && (
                <Text style={styles.errorText}>{errors.note.message}</Text>
              )}
            </View>
          </ScrollView>

          {/* Action Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.saveBtn, isCreating && styles.disabledBtn]}
              onPress={handleSubmit(onSubmit)}
              disabled={isCreating}
              activeOpacity={0.85}
            >
              {isCreating ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.saveBtnText}>Tạo giao dịch</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Sub Modals */}
          <ImageSourceModal
            visible={showSourceModal}
            onClose={() => setShowSourceModal(false)}
            onSelect={(source: "camera" | "gallery") => {
              setShowSourceModal(false);
              handleScanReceipt(source);
            }}
          />

          <ConfirmScanModal
            visible={!!scannedResult}
            data={scannedResult?.data || null}
            imageUri={scannedResult?.imageUri || ""}
            categories={categoryResponse?.data || []}
            onClose={() => setScannedResult(null)}
            onConfirm={() => {
              if (scannedResult?.data) {
                setValue("amount", scannedResult.data.amount.toString());
                setValue("type", scannedResult.data.type);
                setValue("categoryId", scannedResult.data.categoryId);
                setValue("note", scannedResult.data.note);
              }
              setScannedResult(null);
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  content: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    maxHeight: "90%",
    paddingBottom: Platform.OS === "ios" ? 24 : 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[100],
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray[100],
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  scanBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.primaryLight,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.primary + "30",
  },
  scanBannerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  scanBannerIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.sm,
  },
  scanBannerTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.primaryDark,
  },
  scanBannerSub: {
    fontSize: 12,
    color: COLORS.gray[600],
    marginTop: 2,
  },
  typeSelector: {
    flexDirection: "row",
    backgroundColor: COLORS.gray[100],
    borderRadius: RADIUS.lg,
    padding: 4,
    marginBottom: SPACING.lg,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: RADIUS.md,
  },
  typeButtonActiveExpense: {
    backgroundColor: COLORS.danger,
    ...SHADOWS.sm,
  },
  typeButtonActiveIncome: {
    backgroundColor: COLORS.primaryDark,
    ...SHADOWS.sm,
  },
  typeText: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.gray[600],
  },
  typeTextActive: {
    color: COLORS.white,
  },
  inputSection: {
    marginBottom: SPACING.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray[50],
    borderWidth: 1.5,
    borderColor: COLORS.gray[200],
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    height: 56,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: "900",
    color: COLORS.text,
  },
  currencySymbol: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.gray[400],
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 12,
    columnGap: "2.66%",
  },
  noteInput: {
    backgroundColor: COLORS.gray[50],
    borderWidth: 1.5,
    borderColor: COLORS.gray[200],
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    height: 80,
    textAlignVertical: "top",
    fontSize: 15,
    color: COLORS.text,
  },
  footer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
  },
  saveBtn: {
    backgroundColor: COLORS.primaryDark,
    height: 54,
    borderRadius: RADIUS.lg,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.primary,
  },
  disabledBtn: {
    backgroundColor: COLORS.gray[300],
  },
  saveBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "800",
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 4,
  },
});
