import { createStackNavigator } from "@react-navigation/stack";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import LoginScreen from "../features/auth/screens/LoginScreen";
import HomeScreen from "../features/home/screens/HomeScreen";

const Stack = createStackNavigator();
const queryClient = new QueryClient();

export default function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack.Navigator initialRouteName="index">
        <Stack.Screen name="index" options={{ headerShown: false }} component={HomeScreen} />
        <Stack.Screen name="login" options={{ headerShown: false }} component={LoginScreen} />
      </Stack.Navigator>
    </QueryClientProvider>
  );
}

