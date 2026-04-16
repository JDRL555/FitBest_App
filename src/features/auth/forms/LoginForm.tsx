import { useAuthStore } from "@/src/core/store/authStore";
import { Api } from "@/src/shared/services/Api";
import { Login, LoginDTO } from '@features/auth/models/Login';
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginForm() {
  
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginDTO>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const api = new Api<Login>();

  const setUser = useAuthStore((state) => state.setUser);
  const navigation = useNavigation();

  const mutation = useMutation<Login, Error, LoginDTO>({
    mutationFn: async (values: LoginDTO): Promise<Login> => {
      const res = await api.post<LoginDTO, Login>("login", values);

      if (!res.metadata.success || !res.data) {
        throw new Error(res.metadata.message || "Error de autenticación");
      }

      const data = Array.isArray(res.data) ? res.data[0] : res.data;

      if (!data || Array.isArray(data)) {
        throw new Error("Respuesta de API inválida para login");
      }

      return data as Login;
    },
    onSuccess: (data) => {
      setUser({
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        token: data.access_token,
      });

      navigation.navigate("index");
    },
  });

  const onSubmit = (values: LoginDTO) => {
    mutation.mutate(values);
  };

  return (
    <View className="px-6 mt-8">
      <View className="mb-4">
        <Controller
          control={control}
          name="email"
          rules={{ 
            required: "Email es requerido", 
            pattern: { 
              value: /\S+@\S+\.\S+/, 
              message: "Email debe ser válido" 
            } 
          }}
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              placeholder="Correo electrónico"
              keyboardType="email-address"
              autoCapitalize="none"
              className="bg-white p-5 rounded-lg"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
            />
          )}
        />
        {errors.email && <Text className="text-red-500 mt-1">{errors.email.message}</Text>}
      </View>

      <View className="mb-4">
        <Controller
          control={control}
          name="password"
          rules={{ 
            required: "Password es requerido", 
            minLength: { value: 6, message: "Mínimo 6 caracteres" } 
          }}
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              placeholder="Contraseña"
              secureTextEntry
              className="bg-white p-5 rounded-lg"
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
            />
          )}
        />
        {errors.password && <Text className="text-red-500 mt-1">{errors.password.message}</Text>}
      </View>

      {mutation.isError && <Text className="text-red-500 mb-2">{mutation.error?.message || "Error de login"}</Text>}

      <TouchableOpacity
        className="bg-primary px-5 py-3 rounded-lg items-center"
        onPress={handleSubmit(onSubmit)}
        disabled={mutation.isPending || isSubmitting}
      >
        {mutation.isPending ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold">Iniciar sesión</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

