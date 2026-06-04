import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  SafeAreaView,
  FlatList,
  Image,
  
  Dimensions,
  Alert,
  ImageBackground,
  ScrollView,
} from 'react-native';
import { Appbar } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();
const { width } = Dimensions.get('window');

// PRIMEIRO CARROSSEL
const carouselData = [
  { id: '1', source: require('./assets/gta.jpg') },
  { id: '2', source: require('./assets/thelastofus.jpg') },
  { id: '3', source: require('./assets/guitahero.jpg') },
  { id: '4', source: require('./assets/mine.jpg') },
  { id: '5', source: require('./assets/outlast.jpg') },
  { id: '6', source: require('./assets/silence.jpg') },
  { id: '7', source: require('./assets/roblox.jpg') },
  { id: '8', source: require('./assets/Clans.jpg') },
  { id: '9', source: require('./assets/gears.jpg') },
  { id: '10', source: require('./assets/mk.jpg') },
];

// SEGUNDO CARROSSEL
const carouselData2 = [
  { id: '1', source: require('./assets/Robloxjogado.jpg') },
  { id: '2', source: require('./assets/Minejogado.jpg') },
  { id: '3', source: require('./assets/Fortnitejogado.jpg') },
  { id: '4', source: require('./assets/loljogado.jpg') },
  { id: '5', source: require('./assets/gta-online.jpg') },
  { id: '6', source: require('./assets/Cszin.jpg') },
];

// CARDS
const cardsData = [
  { id: '1', titulo: 'Jogos De Pc' },
  { id: '2', titulo: 'Jogos De Mobile' },
  { id: '3', titulo: 'Jogos De Console' },
  { id: '4', titulo: 'Jogos De Cloud Gaming' },
];

// TELA DE LOGIN
function LoginScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');

  const handleEntrar = () => {
    if (!email.includes('@')) {
      Alert.alert(
        'E-mail Inválido',
        'COLOCA UM E-MAIL VALIDO 🐷🐽contendo "@".'
      );
      return;
    }
    navigation.navigate('Comprovante', { nome, email, telephone: telefone });
  };

  return (
    <ImageBackground
      source={require('./assets/tela.jpg')}
      style={styles.loginBackground}
      resizeMode="cover">
      <View style={styles.loginCardAjuste}>
        <Text style={styles.loginTitle}>
          Venha Conhecer os melhores Jogos !
        </Text>

        <TextInput
          placeholder="Digite seu nome"
          placeholderTextColor="#888"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
        />

        <TextInput
          placeholder="Digite seu e-mail"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
        />

        <TextInput
          placeholder="Digite seu telefone"
          placeholderTextColor="#888"
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
          style={styles.input}
        />

        <TextInput
          placeholder="Digite sua senha"
          placeholderTextColor="#888"
          value={senha}
          onChangeText={setSenha}
          style={styles.input}
        />

        <Button title="Entrar no MELHOR APP do 2MDS" onPress={handleEntrar} />
      </View>
    </ImageBackground>
  );
}

// TELA DE COMPROVANTE
function ComprovanteScreen({ route, navigation }) {
  const { nome, email, telefone } = route.params || {
    nome: 'Usuário',
    email: 'Não informado',
    telefone: 'Não informado',
  };

  const protocolo = Math.floor(100000 + Math.random() * 900000);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Appbar.Header style={styles.appbarComprovante}>
        <Appbar.Content
          title="Comprovante Do Betinha"
          titleStyle={styles.title}
        />
      </Appbar.Header>

      <View style={styles.comprovanteContainer}>
        <Text>Login do Beta </Text>

        <View style={styles.divisorPontilhado} />

        <View style={styles.reciboCard}>
          <Text style={styles.reciboLabel}>Protocolo:</Text>
          <Text style={styles.reciboValor}>#{protocolo}</Text>

          <Text style={styles.reciboLabel}>Usuário:</Text>
          <Text style={styles.reciboValor}>{nome}</Text>

          <Text style={styles.reciboLabel}>E-mail:</Text>
          <Text style={styles.reciboValor}>{email}</Text>

          <Text style={styles.reciboLabel}>Telefone:</Text>
          <Text style={styles.reciboValor}>{telefone}</Text>
        </View>

        <View style={styles.divisorPontilhado} />

        <View style={{ width: '100%', marginTop: 10 }}>
          <Button
            title="Acessar a próxima tela, Beta 😚😚"
            onPress={() => navigation.navigate('Home', { nome })}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

// TELA HOME
function HomeScreen({ route }) {
  const { nome } = route.params || { nome: 'Usuário' };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.statusBarPadding} />
      <Appbar.Header style={styles.appbarRoxa}>
        <Appbar.Action icon="menu" onPress={() => {}} color="#fff" />
        <Appbar.Content title={`Olá, ${nome}`} titleStyle={styles.title} />
      </Appbar.Header>
      <ScrollView contentContainerStyle={styles.homeScrollContent}>
        // Função do primeiro carousel lá
        <View style={styles.carouselContainer}>
          <FlatList
            data={carouselData}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardContainer}>
                <Image source={item.source} style={styles.image} />
              </View>
            )}
          />
        </View>
        //Cards
        <View style={styles.cardsGrid}>
          {cardsData.map((item) => (
            <View key={item.id} style={styles.menuCardSimples}>
              <Text style={styles.menuCardTitleSimples}>{item.titulo}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Mais Populares no Momento</Text>
        // Carousel Parte - 2
        <View style={[styles.carouselContainer, { marginBottom: 30 }]}>
          <FlatList
            data={carouselData2}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.cardContainer}>
                <Image source={item.source} style={styles.image} />
              </View>
            )}
          />
        </View>
      </ScrollView>
      //Footer
      <Appbar style={styles.footerRoxo}></Appbar>
    </SafeAreaView>
  );
}

// fUNÇAO ROTAS
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Comprovante" component={ComprovanteScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// CSS
const styles = StyleSheet.create({
  loginBackground: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  loginCardAjuste: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  loginTitle: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    color: '#000',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  statusBarPadding: {
    height: 20,
    backgroundColor: '#6200ee',
  },
  appbarRoxa: {
    backgroundColor: '#6200ee',
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
  },
  homeScrollContent: {
    paddingBottom: 90,
  },
  carouselContainer: {
    height: 200,
    marginTop: 20,
    marginBottom: 10,
  },
  cardContainer: {
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    resizeMode: 'cover',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 20,
    marginTop: 10,
    marginBottom: 5,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 15,
  },
  menuCardSimples: {
    width: '46%',
    height: 90,
    backgroundColor: '#fafafa',
    borderRadius: 12,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e8e8e8',
    elevation: 1,
  },
  menuCardTitleSimples: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    textAlign: 'center',
    paddingHorizontal: 5,
  },
  footerRoxo: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee',
    justifyContent: 'space-around',
    height: 60,
  },
  appbarComprovante: {
    backgroundColor: '#2e7d32',
  },
  comprovanteContainer: {
    flex: 1,
    padding: 25,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  divisorPontilhado: {
    width: '100%',
    height: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    marginVertical: 15,
  },
  reciboCard: {
    width: '100%',
    backgroundColor: '#fafafa',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  reciboLabel: {
    fontSize: 11,
    color: '#999',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    marginTop: 8,
  },
  reciboValor: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
    fontWeight: '500',
  },
});
