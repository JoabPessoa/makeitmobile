import { Pressable, TouchableOpacity, Text } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';

type Props = {
    title: string;
    onPress: () => void;
};

export default function ButtonEntrar ({ title, onPress }: Props) {
    return (
        <LinearGradient
            colors={['#6662EC', '#EC7DCC']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
                width: '70%',
                borderRadius: 25,
                padding: 2
            }}
        >
            <TouchableOpacity
                onPress={onPress}
                style={{
                    width: '100%',
                    backgroundColor: '#fff',
                    padding: 15,
                    borderRadius: 25,
                    alignItems: 'center',
                }}
            >
                <Text
                    style={{
                        color: '#C084FC',
                        fontSize: 16
                    }}
                >
                    {title}
                
                </Text>
            </TouchableOpacity>
        </LinearGradient>    
    );

}