import { ETransactionType } from "../enums/transaction";

export interface ScanResult {
  amount: number;
  note: string;
  categoryId: number;
  type: ETransactionType;
}

const MOCK_RECEIPT_ITEMS = [
  { amount: 55000, note: "Highlands Coffee - Cà phê Phin", categoryId: 1 },
  { amount: 125000, note: "Siêu thị Co.opmart - Hóa đơn mua sắm", categoryId: 1 },
  { amount: 45000, note: "Phở Bò Gia Truyền", categoryId: 1 },
  { amount: 35000, note: "Trà sữa Phúc Long", categoryId: 1 },
  { amount: 180000, note: "Nhà thuốc Long Châu", categoryId: 6 },
  { amount: 85000, note: "GrabBike - Chuyến đi làm", categoryId: 2 },
];

export const analyzeReceipt = async (
  base64Image: string,
  categories: any[]
): Promise<ScanResult | null> => {
  // Simulate AI Processing delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Pick a random mock item
  const randomIndex = Math.floor(Math.random() * MOCK_RECEIPT_ITEMS.length);
  const selectedMock = MOCK_RECEIPT_ITEMS[randomIndex];

  // Try to find matching category ID from passed categories if available
  let categoryId = selectedMock.categoryId;
  if (categories && categories.length > 0) {
    const matchedCategory = categories.find((c) => c.id === categoryId);
    if (!matchedCategory) {
      categoryId = categories[0].id;
    }
  }

  return {
    amount: selectedMock.amount,
    note: selectedMock.note,
    categoryId: categoryId,
    type: ETransactionType.EXPENSE,
  };
};
