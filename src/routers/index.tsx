import { NavigationContainer } from "@react-navigation/native";
import { StackRouter } from "./StackRouters";

export default function Routes() {
    return (
        <NavigationContainer>
            <StackRouter />
        </NavigationContainer>
    )
}