import Logo from '@/assets/icons/Logo';
import Background from '@/assets/images/bg.jpg';
import Button from "@/src/shared/components/Button";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, Text, View } from "react-native";

type RootStackParamList = {
  index: undefined;
  login: undefined;
};

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <>
      <ImageBackground
        source={Background}
        className="h-full relative"
      >
        <View className="z-30 flex items-center justify-center h-full">
          <View className="bg-primary rounded-full p-4 shadow-2xl shadow-primary mb-5">
            <Logo fill={"#fff"} />
          </View>

          <Text className="text-5xl text-white uppercase font-bold">
            transforma
          </Text>

          <Text className="text-5xl text-primary uppercase font-bold mt-3">
            tus limites
          </Text>

          <Text className="text-lg text-center text-slate-300 font-semibold mt-5 py-5 px-7">
            Desde registro de tus rutinas y entrenamientos, hasta consejos con IA, obtendras un incremento realista de tu objetivo deseado. <Text className="text-primary">Ingrese ahora para comenzar con los resultados!</Text>
          </Text>

          <Button 
            text="Iniciar sesion" 
            onPress={() => navigation.navigate("login")}
          />
        </View>

      </ImageBackground>

      <LinearGradient
        colors={['#ffffff00', '#020617']}
        locations={[0.0, 0.75]}
        className="absolute h-full w-full z-10"
      />
    </>
  )
}
