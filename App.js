import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import ListaPetsScreen from "./src/screens/ListaPetsScreen";
import DetalhesPetScreen from "./src/screens/DetalhesPetScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ListaPets">
        <Stack.Screen
          name="ListaPets"
          component={ListaPetsScreen}
          options={{ title: "🐾 Pets para Adoção" }}
        />
        <Stack.Screen
          name="DetalhesPet"
          component={DetalhesPetScreen}
          options={{ title: "Detalhes do Pet" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
