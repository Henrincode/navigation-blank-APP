import { View } from "react-native";
import Header from "../Header";
import Tittle from "../Title";
import ButtonIcon from "../ButtonIcon";
import { StackRouterProps } from "../../routers/StackRouters";

export default function Produto({ navigation, route }: StackRouterProps<"produto">) {
    return (
        <View
            style={{
                flex: 1,
                padding: 32,
                paddingTop: 54
            }}>
            <Header>
                <ButtonIcon onPress={() => navigation.goBack()} nomeIcon="arrow-circle-left" />
                {/* <ButtonIcon nomeIcon="remove-circle" /> */}
                <Tittle>Produto {route.params?.id}</Tittle>
            </Header>
        </View>
    )
}