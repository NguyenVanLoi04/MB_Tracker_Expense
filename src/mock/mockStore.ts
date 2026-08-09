import AsyncStorage from "@react-native-async-storage/async-storage";
import { CATEGORIES } from "../constants/categories";
import { STORAGE_KEYS } from "../constants/storage";
import { ETransactionType } from "../enums/transaction";
import { ICategory } from "../interfaces/category/interface";
import { ITransaction, ITransactionCreate } from "../interfaces/transaction/interface";
import { IUserProfile } from "../interfaces/user.interface";

const MOCK_STORAGE_KEY = "@mock_app_transactions";

export let currentUserName = "Nguyễn Văn Lợi";

export const setStoredUserName = (name: string) => {
  currentUserName = name;
};

export const getMockUserProfile = async (): Promise<IUserProfile> => {
  try {
    const savedName = await AsyncStorage.getItem(STORAGE_KEYS.USER_NAME);
    if (savedName) {
      currentUserName = savedName;
    }
  } catch (e) {
    // fallback
  }

  const transactions = await loadTransactionsFromStorage();

  return {
    id: 1,
    name: currentUserName,
    userName: currentUserName.toLowerCase().replace(/\s+/g, ""),
    isAdmin: false,
    categoryCount: CATEGORIES.length,
    transactionCount: transactions.length,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

export const MOCK_CATEGORIES: ICategory[] = CATEGORIES.map((c) => ({
  id: c.id,
  name: c.name,
  priority: 1,
  status: "ACTIVE",
  color: c.color,
  icon: c.icon,
  isDefault: true,
  type: c.type,
}));

const getDaysAgo = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
};

const getCategoryById = (id: number): ICategory => {
  const found = MOCK_CATEGORIES.find((c) => c.id === id);
  if (found) return found;
  return MOCK_CATEGORIES[0];
};

export const INITIAL_MOCK_TRANSACTIONS: ITransaction[] = [];

let inMemoryTransactions: ITransaction[] | null = null;

export const loadTransactionsFromStorage = async (): Promise<ITransaction[]> => {
  if (inMemoryTransactions !== null) {
    return inMemoryTransactions;
  }
  try {
    const json = await AsyncStorage.getItem(MOCK_STORAGE_KEY);
    if (json) {
      inMemoryTransactions = JSON.parse(json);
      return inMemoryTransactions!;
    }
  } catch (e) {
    console.error("Failed to load mock transactions from AsyncStorage", e);
  }
  inMemoryTransactions = [...INITIAL_MOCK_TRANSACTIONS];
  await saveTransactionsToStorage(inMemoryTransactions);
  return inMemoryTransactions;
};

export const saveTransactionsToStorage = async (list: ITransaction[]) => {
  inMemoryTransactions = list;
  try {
    await AsyncStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("Failed to save mock transactions to AsyncStorage", e);
  }
};

export const getMockTransactions = async (params?: Record<string, any>) => {
  const list = await loadTransactionsFromStorage();
  let filtered = [...list];

  if (params?.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.note.toLowerCase().includes(q) ||
        t.category?.name.toLowerCase().includes(q)
    );
  }

  if (params?.type && params.type !== "all") {
    filtered = filtered.filter(
      (t) => t.type.toUpperCase() === params.type.toUpperCase()
    );
  }

  // Sort by date descending
  filtered.sort(
    (a, b) =>
      new Date(b.transactionDate).getTime() -
      new Date(a.transactionDate).getTime()
  );

  const page = Number(params?.page) || 1;
  const limit = Number(params?.limit) || 15;
  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;

  const startIndex = (page - 1) * limit;
  const paginatedData = filtered.slice(startIndex, startIndex + limit);

  return {
    data: paginatedData,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  };
};

export const createMockTransaction = async (data: ITransactionCreate) => {
  const list = await loadTransactionsFromStorage();
  const nextId = list.length > 0 ? Math.max(...list.map((t) => Number(t.id))) + 1 : 1;

  const category = getCategoryById(data.categoryId);
  const newTrans: ITransaction = {
    id: nextId,
    amount: data.amount,
    note: data.note,
    type: data.type,
    transactionDate: data.transactionDate || new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category,
  };

  const updatedList = [newTrans, ...list];
  await saveTransactionsToStorage(updatedList);
  return {
    statusCode: 201,
    message: "Tạo giao dịch thành công",
    data: newTrans,
  };
};

export const updateMockTransaction = async (
  id: string | number,
  data: ITransactionCreate
) => {
  const list = await loadTransactionsFromStorage();
  const targetId = Number(id);
  const index = list.findIndex((t) => Number(t.id) === targetId);

  if (index !== -1) {
    const category = getCategoryById(data.categoryId);
    const updatedTrans: ITransaction = {
      ...list[index],
      amount: data.amount,
      note: data.note,
      type: data.type,
      transactionDate: data.transactionDate,
      updatedAt: new Date().toISOString(),
      category,
    };
    list[index] = updatedTrans;
    await saveTransactionsToStorage([...list]);
    return {
      statusCode: 200,
      message: "Cập nhật thành công",
      data: updatedTrans,
    };
  }

  throw new Error("Transaction not found");
};

export const deleteMockTransaction = async (id: string | number) => {
  const list = await loadTransactionsFromStorage();
  const targetId = Number(id);
  const filtered = list.filter((t) => Number(t.id) !== targetId);
  await saveTransactionsToStorage(filtered);
  return {
    statusCode: 200,
    message: "Xóa thành công",
    data: { id: targetId },
  };
};

export const getMockTransactionSummary = async () => {
  const list = await loadTransactionsFromStorage();

  let incomeTotal = 0;
  let expenseTotal = 0;

  list.forEach((t) => {
    if (t.type === ETransactionType.INCOME) {
      incomeTotal += t.amount;
    } else if (t.type === ETransactionType.EXPENSE) {
      expenseTotal += t.amount;
    }
  });

  return {
    statusCode: 200,
    message: "Thành công",
    data: [
      { type: "INCOME", totalAmount: incomeTotal },
      { type: "EXPENSE", totalAmount: expenseTotal },
    ],
  };
};
