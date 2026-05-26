import { Text, TextProps } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"

export default function Tittle({ children, ...rest }: TextProps) {
    return (
        <Text style={{ fontSize: 24, fontWeight: 700 }}>
            {children}
        </Text>
    )
}