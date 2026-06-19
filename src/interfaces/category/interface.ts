import { ETransactionType } from "../../enums/transaction";

export interface ICategory {
  id: number;
  name: string;
  priority: number | null;
  status: string;
  color: string;
  icon: string;
  isDefault: boolean;
  type: string;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  type: ETransactionType;
}

export interface CategoryStat extends Category {
  total: number;
  percentage: number;
}
