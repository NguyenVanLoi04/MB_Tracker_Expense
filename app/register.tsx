import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as z from "zod";
import { Icon } from "../src/components/Icon";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../src/constants/theme";
import { useRegister } from "../src/hooks/auth/useRegister";
import { showToast } from "../src/services/toast";

const registerSchema = z.object({
  name: z.string().min(1, "Vui lòng nhập họ và tên"),
  userName: z.string().min(1, "Vui lòng nhập tên đăng nhập"),
  passWord: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu"),
}).refine((data) => data.passWord === data.confirmPassword, {
  message: "Mật khẩu xác nhận không khớp",
  path: ["confirmPassword"],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
  const router = useRouter();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [focusedInput, setFocusedInput] = useState<
    "name" | "userName" | "passWord" | "confirmPassword" | null
  >(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      userName: "",
      passWord: "",
      confirmPassword: "",
    },
  });

  const focusSharedValue = useSharedValue(0);

  useEffect(() => {
    focusSharedValue.value = withSpring(focusedInput ? 1 : 0);
  }, [focusedInput, focusSharedValue]);

  const logoAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: interpolate(focusSharedValue.value, [0, 1], [1, 0.9]) },
        {
          rotate: `${interpolate(focusSharedValue.value, [0, 1], [0, -5])}deg`,
        },
      ],
    };
  });

  const { mutate: registerMutation } = useRegister({
    onSuccess: (data) => {
      showToast.success("Thành công", "Đăng ký tài khoản thành công!");
      router.replace("/login");
    },
    onError: (error) => {
      showToast.error("Lỗi", "Đăng ký thất bại. Vui lòng thử lại!");
    },
  });

  const onSubmit = (data: RegisterFormValues) => {
    const { confirmPassword, ...submitData } = data;
    registerMutation(submitData);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.innerContainer}>
          {/* Header Section */}
          <Animated.View
            entering={FadeInDown.duration(800).springify()}
            style={styles.header}
          >
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <Icon name="arrow-left" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
              <Icon name="user-plus" size={48} color={COLORS.primary} />
            </Animated.View>
            <Text style={styles.title}>Tạo tài khoản</Text>
            <Text style={styles.subtitle}>
              Bắt đầu quản lý tài chính của bạn
            </Text>
          </Animated.View>

          {/* Form Section */}
          <Animated.View
            entering={FadeInDown.delay(200).duration(800).springify()}
            style={styles.form}
          >
            {/* Name Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Họ và tên</Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "name" && styles.inputContainerFocused,
                      errors.name && styles.inputContainerError,
                    ]}
                  >
                    <Icon
                      name="user"
                      size={20}
                      color={
                        focusedInput === "name" ? COLORS.primary : COLORS.gray[400]
                      }
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Nhập họ và tên"
                      placeholderTextColor={COLORS.gray[400]}
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedInput("name")}
                      onBlur={() => {
                        setFocusedInput(null);
                        onBlur();
                      }}
                    />
                  </View>
                )}
              />
              {errors.name && (
                <Text style={styles.errorText}>{errors.name.message}</Text>
              )}
            </View>

            {/* Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Tên đăng nhập</Text>
              <Controller
                control={control}
                name="userName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "userName" && styles.inputContainerFocused,
                      errors.userName && styles.inputContainerError,
                    ]}
                  >
                    <Icon
                      name="user"
                      size={20}
                      color={
                        focusedInput === "userName" ? COLORS.primary : COLORS.gray[400]
                      }
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Nhập tên đăng nhập"
                      placeholderTextColor={COLORS.gray[400]}
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedInput("userName")}
                      onBlur={() => {
                        setFocusedInput(null);
                        onBlur();
                      }}
                      autoCapitalize="none"
                    />
                  </View>
                )}
              />
              {errors.userName && (
                <Text style={styles.errorText}>{errors.userName.message}</Text>
              )}
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mật khẩu</Text>
              <Controller
                control={control}
                name="passWord"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "passWord" && styles.inputContainerFocused,
                      errors.passWord && styles.inputContainerError,
                    ]}
                  >
                    <Icon
                      name="lock"
                      size={20}
                      color={
                        focusedInput === "passWord"
                          ? COLORS.primary
                          : COLORS.gray[400]
                      }
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Nhập mật khẩu"
                      placeholderTextColor={COLORS.gray[400]}
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedInput("passWord")}
                      onBlur={() => {
                        setFocusedInput(null);
                        onBlur();
                      }}
                      secureTextEntry={!isPasswordVisible}
                    />
                    <TouchableOpacity
                      onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                      style={styles.eyeIcon}
                    >
                      <Icon
                        name={isPasswordVisible ? "eye-off" : "eye"}
                        size={20}
                        color={COLORS.gray[400]}
                      />
                    </TouchableOpacity>
                  </View>
                )}
              />
              {errors.passWord && (
                <Text style={styles.errorText}>{errors.passWord.message}</Text>
              )}
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Xác nhận mật khẩu</Text>
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View
                    style={[
                      styles.inputContainer,
                      focusedInput === "confirmPassword" &&
                      styles.inputContainerFocused,
                      errors.confirmPassword && styles.inputContainerError,
                    ]}
                  >
                    <Icon
                      name="shield"
                      size={20}
                      color={
                        focusedInput === "confirmPassword"
                          ? COLORS.primary
                          : COLORS.gray[400]
                      }
                      style={styles.inputIcon}
                    />
                    <TextInput
                      style={styles.input}
                      placeholder="Nhập lại mật khẩu"
                      placeholderTextColor={COLORS.gray[400]}
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedInput("confirmPassword")}
                      onBlur={() => {
                        setFocusedInput(null);
                        onBlur();
                      }}
                      secureTextEntry={!isConfirmPasswordVisible}
                    />
                    <TouchableOpacity
                      onPress={() =>
                        setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
                      }
                      style={styles.eyeIcon}
                    >
                      <Icon
                        name={isConfirmPasswordVisible ? "eye-off" : "eye"}
                        size={20}
                        color={COLORS.gray[400]}
                      />
                    </TouchableOpacity>
                  </View>
                )}
              />
              {errors.confirmPassword && (
                <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>
              )}
            </View>

            {/* Register Button */}
            <Animated.View entering={FadeInDown.delay(400).springify()}>
              <TouchableOpacity
                style={styles.registerButton}
                activeOpacity={0.8}
                onPress={handleSubmit(onSubmit)}
              >
                <Text style={styles.registerButtonText}>Đăng ký ngay</Text>
              </TouchableOpacity>
            </Animated.View>

            {/* Login Link */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Đã có tài khoản? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.loginLinkText}>Đăng nhập</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  innerContainer: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: SPACING.xl,
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 0,
    top: 24, // Vertically center aligned roughly with the logo height
    padding: SPACING.sm,
    zIndex: 1,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
    ...SHADOWS.primary,
    marginTop: SPACING.lg,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    fontWeight: "500",
  },
  form: {
    width: "100%",
  },
  inputGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.gray[200],
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    height: 54,
  },
  inputContainerFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  inputIcon: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    height: "100%",
  },
  eyeIcon: {
    padding: SPACING.xs,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: RADIUS.lg,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.primary,
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  loginText: {
    color: COLORS.textLight,
    fontSize: 15,
  },
  loginLinkText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: "700",
  },
  inputContainerError: {
    borderColor: "#ef4444",
  },
  errorText: {
    color: "#ef4444",
    fontSize: 12,
    marginTop: SPACING.xs,
    marginLeft: SPACING.xs,
  },
});
