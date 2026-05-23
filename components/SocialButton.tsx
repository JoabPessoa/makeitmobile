import { View, Image, TouchableOpacity } from 'react-native';

type Props = {
  icon: any;
  onPress: () => void;
};

export default function SocialButton({ icon, onPress }: Props) {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.4} 
            style={{
                width: 55,
                height: 55,
                backgroundColor: '#F8F6F7',
                borderRadius: 90,
                margin: 15,
                borderWidth: 1.2,
                borderColor: '#ddd',
                justifyContent: 'center', 
                alignItems: 'center'      
            }}
        >

            <Image
                source={icon}
                style={{
                    width: 30,
                    height: 32,
                    resizeMode: 'contain',
                }}
            />
        </TouchableOpacity>

    );
}