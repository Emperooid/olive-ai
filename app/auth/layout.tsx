import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="security-questions" />
      <Stack.Screen name="otp-verification" />
      <Stack.Screen name="business-setup" />
    </Stack>
  );
}