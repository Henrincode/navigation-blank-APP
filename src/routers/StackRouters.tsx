import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack"
import Home from "../components/app/Home"
import Produto from "../components/app/Produto"

export type RotasDisponiveis = {
    home: undefined
    produto: undefined | { id: string }
}

export type StackRouterProps<RotaAtual extends keyof RotasDisponiveis>
    = NativeStackScreenProps<RotasDisponiveis, RotaAtual>

const Stack = createNativeStackNavigator<RotasDisponiveis>()

export function StackRouter() {
    return (
        <Stack.Navigator screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="home" component={Home} />
            <Stack.Screen name="produto" component={Produto} />
        </Stack.Navigator>
    )
}