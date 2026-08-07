import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../../constants/storage";
import { INestResponse } from "../../interfaces/interface.common";
import { IUserProfile } from "../../interfaces/user.interface";
import { getMockUserProfile, setStoredUserName } from "../../mock/mockStore";

export const userLogin = async (data: any) => {
  const name = data?.name || data?.userName || "Nguyễn Văn Lợi";
  setStoredUserName(name);
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, name);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_TOKEN, "mock_session_token");
  } catch (e) {
    console.error("Failed to save user name to storage", e);
  }

  const profile = await getMockUserProfile();
  return {
    data: {
      accessToken: "mock_session_token",
      user: profile,
    },
  };
};

export const userRegister = async (data: any) => {
  return userLogin(data);
};

export const getUserProfile = async (): Promise<INestResponse<IUserProfile>> => {
  const profile = await getMockUserProfile();
  return {
    statusCode: 200,
    message: "Thành công",
    data: profile,
  };
};
