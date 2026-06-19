import { useMutation } from "@tanstack/react-query";
import { ICallbackResponse } from "../../interfaces/interface.common";
import { userRegister } from "../../services/auth/service";

export const useRegister = (callback: ICallbackResponse) => {
  return useMutation({
    mutationFn: userRegister,
    onSuccess: (data: any, variables: any) => {
      callback.onSuccess(data, variables);
    },
    onError: (error: Error) => {
      callback.onError(error);
    },
  });
};
