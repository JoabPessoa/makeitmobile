import { Quicksand_400Regular, Quicksand_700Bold, useFonts } from '@expo-google-fonts/quicksand';
import { Link } from 'expo-router';
import { Image, ImageBackground, Text, TextInput, View } from 'react-native';
import ButtonEntrar from '../components/ButtonEntrar';
import SocialButton from '../components/SocialButton';

export default function index() {

  const [fontsLoaded] = useFonts({
    Quicksand_400Regular,
    Quicksand_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ImageBackground
      source={require('../assets/images/TelaLoginFundo.png')}
      style={{ flex: 1 }}
    >

      {/* TOPO - LOGO */}
      <View
        style={{
          flex: 0.7,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 20
        }}
      >
        <Image
          source={require('../assets/images/Logo.png')}
          style={{
            width: 190,
            height: 50,
            resizeMode: 'contain'
          }}
        />
      </View>

      {/* CONTEÚDO (inputs + botões) */}
      <View
        style={{
          flex: 1.3,
          padding: 20,
          marginTop: -60
        }}
      >

        {/* INPUT EMAIL */}
        <TextInput
          placeholder='Email'
          placeholderTextColor='#979797'
          style={{
            height: 60,
            width: '100%',
            backgroundColor: '#F8F6F7',
            padding: 12,
            borderRadius: 30,
            marginBottom: 10,
            borderWidth: 1.2,
            borderColor: '#ddd',
            fontFamily: 'Quicksand_400Regular'
          }}
        />

        {/* INPUT SENHA */}
        <TextInput
          placeholder='Senha'
          placeholderTextColor='#979797'
          secureTextEntry
          style={{
            height: 60,
            width: '100%',
            backgroundColor: '#F8F6F7',
            padding: 12,
            borderRadius: 30,
            marginBottom: 10,
            borderWidth: 1.2,
            borderColor: '#ddd',
            fontFamily: 'Quicksand_400Regular'
          }}
        />

        {/* BOTÕES SOCIAIS */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: -5
          }}
        >
          <SocialButton icon={require('../assets/images/iconGoogle.png')}  
            onPress={() => console.log('Entrar com Google')}/>
          <SocialButton icon={require('../assets/images/iconApple.png')} 
            onPress={() => console.log('Entrar com Apple')}/>
          <SocialButton icon={require('../assets/images/iconX.png')} 
            onPress={() => console.log('Entrar com X')}/>
          <SocialButton icon={require('../assets/images/iconMeta.png')} 
            onPress={() => console.log('Entrar com Meta')}/>
        </View>

        {/* BOTÃO ENTRAR */}
        <View style={{ marginTop: 10, justifyContent: 'flex-start', alignItems: 'center' }}>
          <ButtonEntrar
            title="Entrar"
            onPress={() => console.log('clicou')}
          />
        </View>

        <View style={{alignItems: 'center', marginTop: 10}}>
          <Text
            onPress={() => console.log('Ir para cadastro')}
            style={{
              fontFamily: 'Quicksand_700Bold',
              fontSize: 12,
              color: '#979797'
            }}
            
          > <Link href='/cadastro'> NÃO POSSUI CONTA? CADASTRE-SE </Link>

          </Text>
        </View>

      </View>

    </ImageBackground>
  );
}