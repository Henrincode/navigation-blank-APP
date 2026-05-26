import { View } from "react-native";
import Header from "../Header";
import Tittle from "../Title";
import ButtonIcon from "../ButtonIcon";

import { StackRouterProps } from "../../routers/StackRouters";

export default function Home({ navigation }: StackRouterProps<"home">) {


    return (
        <View
            style={{
                flex: 1,
                padding: 32,
                paddingTop: 54
            }}>
            <Header>
                <Tittle>Home</Tittle>
                <ButtonIcon nomeIcon="add-circle" onPress={() => navigation.navigate("produto", {id: '67'})} />
            </Header>
        </View>
    )
}