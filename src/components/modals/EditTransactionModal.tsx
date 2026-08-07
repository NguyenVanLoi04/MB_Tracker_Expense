import { useGetDefaultCategory } from "@/hooks/category/useGetDefaultCategory";
import { ETransactionType } from "@/enums/transaction";
import { Transaction } from "@/interfaces/transaction/interface";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect } from "react";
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
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { useExpense } from "../../context/ExpenseContext";
import { ITransactionFormData } from "../../interfaces/transaction/interface";
import { transactionSchema } from "../../schemas/transaction/schema";
import { Icon } from "../common/Icon";
import { CategoryItem } from "../home/CategoryItem";

interface EditTransactionModalProps {
  visible: boolean;
  onClose: () => void;
  transaction: Transaction | null;
}

export const EditTransactionModal = ({
  visible,
  onClose,
  transaction,
}: EditTransactionModalProps) => {
  const { updateTransaction, isUpdating } = useExpense();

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

  useEffect(() => {
    if (visible && transaction) {
      reset({
        type: transaction.type,
        amount: transaction.amount.toString(),
        categoryId: transaction.categoryId,
        note: transaction.note,
      });
    }
  }, [transaction, visible, reset]);

  const handleCategoryPress = React.useCallback(
    (id: number) => {
      setValue("categoryId", id);
    },
    [setValue]
  );

  const onSubmit: SubmitHandler<ITransactionFormData> = async (data) => {
    if (!transaction) return;
    const amountNum = Number(data.amount);
    if (isNaN(amountNum)) return;

    try {
      await updateTransaction({
        ...transaction,
        amount: amountNum,
        categoryId: data.categoryId,
        note: data.note,
        type: data.type,
      });
      onClose();
    } catch (error) {
      console.log("Transaction update failed:", error);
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
          {/* Modal Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Icon name="x" size={22} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Sửa giao dịch</Text>
            <View style={{ width: 44 }} />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          >
            {/* Type Switcher */}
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
              style={[styles.saveBtn, isUpdating && styles.disabledBtn]}
              onPress={handleSubmit(onSubmit)}
              disabled={isUpdating}
              activeOpacity={0.85}
            >
              {isUpdating ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.saveBtnText}>Cập nhật giao dịch</Text>
              )}
            </TouchableOpacity>
          </View>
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
