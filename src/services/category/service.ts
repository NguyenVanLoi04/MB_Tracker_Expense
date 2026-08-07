import { ICategory } from "../../interfaces/category/interface";
import { INestResponse } from "../../interfaces/interface.common";
import { MOCK_CATEGORIES } from "../../mock/mockStore";

export const getCategories = async (): Promise<INestResponse<ICategory[]>> => {
  // Simulate delay
  await new Promise((resolve) => setTimeout(resolve, 150));
  return {
    statusCode: 200,
    message: "Thành công",
    data: MOCK_CATEGORIES,
  };
};
