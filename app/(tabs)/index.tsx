import { useRouter } from "expo-router";
import React from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  Layout,
  ZoomIn,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { AddTransactionModal } from "../../src/components/AddTransactionModal";
import { HomeHeader } from "../../src/components/home/HomeHeader";
import { CategoryStats } from "../../src/components/home/CategoryStats";
import { RecentTransactionsList } from "../../src/components/home/RecentTransactionsList";
import { Icon } from "../../src/components/Icon";
import { SpendingChart } from "../../src/components/SpendingChart";
import { SummaryCard } from "../../src/components/SummaryCard";
import { TransactionDetailModal } from "../../src/components/TransactionDetailModal";
import { COLORS, SHADOWS } from "../../src/constants/theme";
import { useDashboard } from "../../src/hooks/useDashboard";
import { Transaction } from "../../src/interfaces/transaction/interface";
export default function DashboardScreen() {
  const {
    summary,
    recentTransactions,
    categoryStats,
    modalVisible,
    setModalVisible,
    detailVisible,
    setDetailVisible,
    selectedTransaction,
    setSelectedTransaction,
    weeklySpending,
  } = useDashboard();

  const router = useRouter();
  const handleTransactionPress = React.useCallback((transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setDetailVisible(true);
  }, [setSelectedTransaction, setDetailVisible]);

  const handleEditTransaction = (transaction: Transaction) => {
    setDetailVisible(false);
    setSelectedTransaction(transaction);
    setModalVisible(true);
  };

  const handleAddNewPress = () => {
    setSelectedTransaction(null);
    setModalVisible(true);
  };



  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <HomeHeader />

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        entering={FadeIn.delay(200)}
      >
        <Animated.View
          entering={ZoomIn.delay(300).springify()}
          layout={Layout.springify()}
        >
          <SummaryCard
            balance={summary.balance}
            income={summary.income}
            expense={summary.expense}
          />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(400)}
          layout={Layout.springify()}
        >
          <SpendingChart data={weeklySpending} title="Chi tiêu tuần này" />
        </Animated.View>

        <RecentTransactionsList
          transactions={recentTransactions}
          onSeeAll={() => router.push("/explore")}
          onTransactionPress={handleTransactionPress}
        />

        <CategoryStats categoryStats={categoryStats} />
      </Animated.ScrollView>

      <Animated.View
        entering={ZoomIn.delay(800).springify()}
        style={styles.fabContainer}
      >
        <TouchableOpacity style={styles.fab} onPress={handleAddNewPress}>
          <Icon name="plus" size={30} color={COLORS.white} />
        </TouchableOpacity>
      </Animated.View>

      <AddTransactionModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setSelectedTransaction(null);
        }}
        initialData={selectedTransaction}
      />

      <TransactionDetailModal
        transaction={selectedTransaction}
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false);
          setSelectedTransaction(null);
        }}
        onEdit={handleEditTransaction}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  fabContainer: {
    position: "absolute",
    bottom: 24,
    right: 24,
    zIndex: 100,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.primary,
  },
});
