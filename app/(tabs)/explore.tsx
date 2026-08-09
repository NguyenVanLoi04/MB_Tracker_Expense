import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "../../src/components/common/Icon";
import { TransactionDetailModal } from "../../src/components/modals/TransactionDetailModal";
import { TransactionItem } from "../../src/components/transaction/TransactionItem";
import { TransactionItemSkeleton } from "../../src/components/transaction/TransactionItemSkeleton";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../src/constants/theme";
import { ETransactionType } from "../../src/enums/transaction";
import { useGetInfiniteTransactions } from "../../src/hooks/transaction/useGetInfiniteTransactions";
import { Transaction } from "../../src/interfaces/transaction/interface";
import { useSettings } from "../../src/context/SettingsContext";
import { DARK_COLORS } from "../../src/constants/theme";

export default function HistoryScreen() {
  const { isDarkMode, language, t } = useSettings();
  const themeColors = isDarkMode ? DARK_COLORS : COLORS;

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | ETransactionType>("all");
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [detailVisible, setDetailVisible] = useState(false);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useGetInfiniteTransactions({
      limit: 15,
      search: search !== "" ? search : undefined,
      type: filterType,
    });

  const transactions = useMemo(() => {
    if (!data) return [];
    const items = data.pages.flatMap((page) => page.data || []);
    return items.map((apiItem: any) => ({
      id: apiItem.id.toString(),
      amount: apiItem.amount,
      categoryId: apiItem.category?.id || 1,
      note: apiItem.note,
      transactionDate: apiItem.transactionDate,
      type: apiItem.type,
      category: apiItem.category,
    }));
  }, [data]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const noteText = (t.note || "").toLowerCase();
      const categoryText = (t.category?.name || "").toLowerCase();
      const searchText = search.toLowerCase();
      const matchesSearch = noteText.includes(searchText) || categoryText.includes(searchText);
      const matchesType = filterType === "all" || t.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [transactions, search, filterType]);

  const handleTransactionPress = React.useCallback(
    (transaction: Transaction) => {
      setSelectedTransaction(transaction);
      setDetailVisible(true);
    },
    []
  );

  const renderItem = React.useCallback(
    ({ item }: { item: Transaction }) => (
      <TransactionItem
        transaction={item}
        onPress={handleTransactionPress}
      />
    ),
    [handleTransactionPress]
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={["top", "left", "right"]}>
      {/* Top Title Bar */}
      <View style={[styles.header, { backgroundColor: themeColors.background }]}>
        <Text style={[styles.title, { color: themeColors.text }]}>{t("history")}</Text>
        <Text style={[styles.subtitle, { color: themeColors.textSecondary }]}>
          {language === "English" ? "Track & lookup your transactions" : "Theo dõi & tra cứu các khoản thu chi"}
        </Text>
      </View>

      {/* Filter & Search Bar Area */}
      <View style={styles.searchFilterContainer}>
        {/* Search Bar */}
        <View style={[styles.searchBar, { backgroundColor: themeColors.white, borderColor: themeColors.gray[200] }]}>
          <Icon name="search" size={18} color={themeColors.gray[400]} />
          <TextInput
            style={[styles.searchInput, { color: themeColors.text }]}
            placeholder={t("searchPlaceholder")}
            placeholderTextColor={themeColors.gray[400]}
            value={search}
            onChangeText={setSearch}
          />
          {search !== "" && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Icon name="x-circle" size={18} color={themeColors.gray[400]} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filter Pills */}
        <View style={styles.filterPillsRow}>
          {[
            { key: "all", label: language === "English" ? "All" : "Tất cả" },
            { key: ETransactionType.EXPENSE, label: t("expense") },
            { key: ETransactionType.INCOME, label: t("income") },
          ].map((pill) => {
            const isActive = filterType === pill.key;
            return (
              <TouchableOpacity
                key={pill.key}
                activeOpacity={0.8}
                style={[
                  styles.filterPill,
                  { backgroundColor: themeColors.white, borderColor: themeColors.gray[200] },
                  isActive && [styles.filterPillActive, { backgroundColor: themeColors.primaryDark, borderColor: themeColors.primaryDark }],
                ]}
                onPress={() => setFilterType(pill.key as any)}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    { color: themeColors.gray[600] },
                    isActive && styles.filterPillTextActive,
                  ]}
                >
                  {pill.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Transaction List */}
      {isLoading ? (
        <View style={styles.skeletonContainer}>
          {[1, 2, 3, 4, 5].map((key) => (
            <TransactionItemSkeleton key={key} />
          ))}
        </View>
      ) : filteredTransactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconBg}>
            <Icon name="inbox" size={44} color={COLORS.gray[300]} />
          </View>
          <Text style={styles.emptyTitle}>Không tìm thấy giao dịch</Text>
          <Text style={styles.emptySubtitle}>
            Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc của bạn
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTransactions}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={COLORS.primary} />
              </View>
            ) : null
          }
        />
      )}

      {/* Detail Modal */}
      <TransactionDetailModal
        transaction={selectedTransaction}
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false);
          setSelectedTransaction(null);
        }}
      />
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
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.gray[500],
    fontWeight: "500",
    marginTop: 2,
  },
  searchFilterContainer: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
    ...SHADOWS.sm,
    marginBottom: SPACING.md,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    marginLeft: SPACING.xs,
    fontWeight: "500",
  },
  filterPillsRow: {
    flexDirection: "row",
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  filterPillActive: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primaryDark,
    ...SHADOWS.sm,
  },
  filterPillText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.gray[600],
  },
  filterPillTextActive: {
    color: COLORS.white,
    fontWeight: "700",
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: 40,
  },
  skeletonContainer: {
    paddingHorizontal: SPACING.lg,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
  },
  emptyIconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.gray[100],
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.gray[500],
    textAlign: "center",
  },
  footerLoader: {
    paddingVertical: SPACING.md,
    alignItems: "center",
  },
});
