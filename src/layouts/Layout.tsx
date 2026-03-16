import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../features/home/screens/HomeScreen";

const Stack = createStackNavigator();

export default function Layout() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="index" options={{ headerShown: false }} component={HomeScreen} />
    </Stack.Navigator>
  )
}
