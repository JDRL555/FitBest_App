import Logo from '@/assets/icons/Logo';
import LoginForm from '@/src/features/auth/forms/LoginForm';
import Navbar from '@/src/shared/components/ui/Navbar';
import React from 'react';
import { Text, View } from 'react-native';

import tailwindConfig from '@/tailwind.config';
import resolveConfig from 'tailwindcss/resolveConfig';

export default function LoginScreen() {
  const fullConfig = resolveConfig(tailwindConfig);
  const primaryColor = fullConfig.theme.colors?.primary || "#2f4d03";

  return (
    <View className="bg-secondary h-screen">
      <Navbar text="Login" />

      <View className="px-6">
        <View className="mt-6 flex-row justify-center bg-primary-50 p-7 rounded-full w-36 border border-slate-400 mx-auto">
          <Logo fill={primaryColor} width={75} height={75} />
        </View>

        <Text className="text-white text-2xl font-bold text-center mt-4">
          ¡Bienvenido/a de vuelta!
        </Text>

        <Text className="text-slate-400 text-lg font-semibold text-center mt-2 w-[80%] mx-auto">
          Inicie sesión con su cuenta, o regístrese para comenzar con su transformación.
        </Text>

        <LoginForm />
      </View>
    </View>
  );
}
