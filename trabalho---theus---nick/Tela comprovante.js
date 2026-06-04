function ComprovanteScreen({ route, navigation }) {
  const { nome, email, telefone } = route.params || {
    nome: 'Usuário',
    email: 'Não informado',
    telefone: 'Não informado',
  };

  const numeroProtocolo = Math.floor(100000 + Math.random() * 900000);

  const dataAtual = new Date().toLocaleDateString('pt-BR');
  const horaAtual = new Date().toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.statusBarPaddingComprovante} />

      <Appbar.Header style={styles.appbarComprovante}>
        <Appbar.Content
          title="Comprovante de Cadastro"
          titleStyle={styles.title}
        />
      </Appbar.Header>

      <View style={styles.comprovanteContainer}>
        <View style={styles.sucessoBadge}>
          <Text style={styles.sucessoTextoCheck}>✓</Text>
        </View>

        <Text style={styles.sucessoTitulo}>Cadastro Concluído!</Text>
        <Text style={styles.sucessoSubtitulo}>
          Seus dados foram registrados com sucesso no sistema.
        </Text>

        <View style={styles.linhaDivisoria} />

        <View style={styles.detalhesBloco}>
          <Text style={styles.comprovanteLabel}>Protocolo:</Text>
          <Text style={styles.comprovanteValor}>#{numeroProtocolo}</Text>

          <Text style={styles.comprovanteLabel}>Data e Hora:</Text>
          <Text style={styles.comprovanteValor}>
            {dataAtual} às {horaAtual}
          </Text>

          <Text style={styles.comprovanteLabel}>Nome do Titular:</Text>
          <Text style={styles.comprovanteValor}>{nome}</Text>

          <Text style={styles.comprovanteLabel}>E-mail Cadastrado:</Text>
          <Text style={styles.comprovanteValor}>{email}</Text>

          <Text style={styles.comprovanteLabel}>Telefone:</Text>
          <Text style={styles.comprovanteValor}>{telefone}</Text>
        </View>

        <View style={styles.linhaDivisoria} />

        <View style={styles.botaoEspacamento}>
          <Button
            title="Voltar para o Início"
            color="#2e7d32"
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              })
            }
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
