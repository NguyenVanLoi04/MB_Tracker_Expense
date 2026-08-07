import React from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";
import { CATEGORIES } from "../../constants/categories";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../constants/theme";
import { useExpense } from "../../context/ExpenseContext";
import { ETransactionType } from "../../enums/transaction";
import { Transaction } from "../../interfaces/transaction/interface";
import { formatCurrency, formatFullDateTime } from "../../utils";
import { Icon } from "../common/Icon";

interface TransactionDetailModalProps {
  transaction: Transaction | null;
  visible: boolean;
  onClose: () => void;
  onEdit?: (transaction: Transaction) => void;
}

export const TransactionDetailModal = ({
  transaction,
  visible,
  onClose,
  onEdit,
}: TransactionDetailModalProps) => {
  const { deleteTransaction } = useExpense();
  const [showConfirmDelete, setShowConfirmDelete] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);

  if (!transaction) return null;

  const category =
    transaction.category || CATEGORIES.find((c) => c.id === transaction.categoryId) || CATEGORIES[7];
  const isExpense = transaction.type === ETransactionType.EXPENSE;

  const handleDelete = () => {
    setShowConfirmDelete(true);
  };

  const confirmDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTransaction(transaction.id);
      setShowConfirmDelete(false);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Chi tiết giao dịch</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Icon name="x" size={24} color={COLORS.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.body}>
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: category.color + "15" },
              ]}
            >
              <Icon name={category.icon} size={42} color={category.color} />
            </View>

            <Text style={styles.categoryName}>{category.name}</Text>
            <Text
              style={[
                styles.amount,
                { color: isExpense ? COLORS.danger : COLORS.success },
              ]}
            >
              {isExpense ? "-" : "+"}
              {formatCurrency(transaction.amount)}
            </Text>

            <View style={styles.infoBox}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Thời gian</Text>
                <Text style={styles.infoValue}>
                  {formatFullDateTime(transaction.transactionDate)}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Loại giao dịch</Text>
                <Text
                  style={[
                    styles.infoValue,
                    { color: isExpense ? COLORS.danger : COLORS.success },
                  ]}
                >
                  {isExpense ? "Khoản chi" : "Khoản thu"}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Ghi chú</Text>
                <Text style={styles.infoValue}>
                  {transaction.note || "Không có ghi chú"}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => {
                if (transaction && onEdit) {
                  onEdit(transaction);
                }
              }}
            >
              <Icon name="pencil" size={18} color={COLORS.primary} />
              <Text style={styles.editButtonText}>Chỉnh sửa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <ActivityIndicator size="small" color={COLORS.danger} />
              ) : (
                <>
                  <Icon name="trash-2" size={18} color={COLORS.danger} />
                  <Text style={styles.deleteButtonText}>Xóa</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal
        visible={showConfirmDelete}
        transparent={true}
        animationType="fade"
      >
        <View style={styles.overlay}>
          <Animated.View
            entering={ZoomIn.duration(300).springify()}
            style={styles.confirmBox}
          >
            <View style={styles.confirmIconBox}>
              <Icon name="alert-circle" size={32} color={COLORS.danger} />
            </View>
            <Text style={styles.confirmTitle}>Xác nhận xóa</Text>
            <Text style={styles.confirmMessage}>
              Giao dịch này sẽ bị xóa vĩnh viễn và không thể khôi phục. Bạn có chắc chắn không?
            </Text>
            
            <View style={styles.confirmActions}>
              <TouchableOpacity
                style={styles.cancelConfirmBtn}
                onPress={() => setShowConfirmDelete(false)}
                disabled={isDeleting}
              >
                <Text style={styles.cancelConfirmText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.doDeleteBtn}
                onPress={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <ActivityIndicator size="small" color={COLORS.white} />
                ) : (
                  <Text style={styles.doDeleteText}>Xóa giao dịch</Text>
                )}
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.lg,
  },
  content: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    width: "100%",
    padding: SPACING.lg,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  closeBtn: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
  },
  body: {
    alignItems: "center",
  },
  iconContainer: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textLight,
  },
  amount: {
    fontSize: 32,
    fontWeight: "900",
    marginVertical: SPACING.sm,
  },
  infoBox: {
    backgroundColor: COLORS.gray[50],
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    width: "100%",
    marginTop: SPACING.lg,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: SPACING.sm,
  },
  infoLabel: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    textAlign: "right",
    flex: 1,
    marginLeft: SPACING.lg,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray[200],
  },
  footer: {
    flexDirection: "row",
    gap: SPACING.md,
    marginTop: SPACING.xxl,
  },
  editButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
    gap: 8,
  },
  editButtonText: {
    color: COLORS.primary,
    fontWeight: "bold",
  },
  deleteButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.danger,
    gap: 8,
  },
  deleteButtonText: {
    color: COLORS.danger,
    fontWeight: "bold",
  },
  confirmBox: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    width: "85%",
    alignItems: "center",
    ...SHADOWS.lg,
    elevation: 10,
  },
  confirmIconBox: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.danger + "15",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  confirmTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  confirmMessage: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: "center",
    marginBottom: SPACING.xl,
    lineHeight: 22,
  },
  confirmActions: {
    flexDirection: "row",
    gap: SPACING.md,
    width: "100%",
  },
  cancelConfirmBtn: {
    flex: 1,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.gray[100],
    borderRadius: RADIUS.lg,
    alignItems: "center",
  },
  cancelConfirmText: {
    color: COLORS.text,
    fontWeight: "600",
    fontSize: 16,
  },
  doDeleteBtn: {
    flex: 1,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.danger,
    borderRadius: RADIUS.lg,
    alignItems: "center",
  },
  doDeleteText: {
    color: COLORS.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});
