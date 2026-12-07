import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [quantidade, setQuantidade] = useState(5);

  function adicionarUnidade() {
    setQuantidade((atual) => (atual < 20 ? atual + 1 : 20));
  }

  function removerUnidade() {
    setQuantidade((atual) => (atual > 0 ? atual - 1 : 0));
  }

  function zerarEstoque() {
    setQuantidade(0);
  }

  function adicionarMaisCinco(){
    setQuantidade((atual) => (atual + 5 <= 20? atual + 5 : 20));
  }

  function removerMenosCinco(){
    setQuantidade((atual) => (atual >= 5 ? atual - 5 : 0));
  }

  const semEstoque = quantidade === 0;
  const estoqueCheio = quantidade >= 20;

  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Controle de Unidade</Text>
      <Text style={styles.produto}>Item: Camiseta Bazar (M)</Text>

      <View style={styles.visor}>
        <Text style={styles.numero}>{quantidade}</Text>
        <Text style={styles.legenda}>
          {semEstoque ? '⚠️ Esgotado' : 'unidades disponíveis'}
        </Text>

        <Text style={styles.legenda}>
          {estoqueCheio && (
            <Text style={styles.legenda}>📦 Estoque cheio</Text>
          )}
        </Text>
      </View>

      <View style={styles.linhaBotoes}>
        <TouchableOpacity
          style={[styles.botao, styles.botaoMenos, semEstoque && styles.botaoDesabilitado]}
          onPress={removerUnidade}
          disabled={semEstoque}
        >
          <Text style={styles.textoBotao}>- 1</Text>
        </TouchableOpacity>

        <TouchableOpacity 
        style={[styles.botao, styles.botaoMais, estoqueCheio && styles.botaoDesabilitado]} 
        onPress={adicionarUnidade}
        disabled={estoqueCheio}
        >
          <Text style={styles.textoBotao}>+ 1</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.linhaBotoes}>
        <TouchableOpacity
          style={[styles.botao, styles.botaoMenos, semEstoque && styles.botaoDesabilitado]}
          onPress={removerMenosCinco}
          disabled={semEstoque}
        >
          <Text style={styles.textoBotao}> -5</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.botao, styles.botaoMais, estoqueCheio && styles.botaoDesabilitado]}
          onPress={adicionarMaisCinco}
          disabled={estoqueCheio}
        >
          <Text style={styles.textoBotao}> +5</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.botaoZerar} onPress={zerarEstoque}>
        <Text style={styles.textoZerar}>Zerar Estoque</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  produto: {
    fontSize: 16,
    color: '#94a3b8',
    marginTop: 6,
    marginBottom: 28,
  },
  visor: {
    width: '100%',
    backgroundColor: '#1e293b',
    padding: 28,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  numero: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#38bdf8',
  },
  legenda: {
    fontSize: 15,
    color: '#cbd5e1',
    marginTop: 6,
  },
  linhaBotoes: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  botao: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  botaoMenos: {
    backgroundColor: '#ef4444',
  },
  botaoMais: {
    backgroundColor: '#10b981',
  },
  botaoDesabilitado: {
    backgroundColor: '#475569',
    opacity: 0.5,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  botaoZerar: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  textoZerar: {
    color: '#94a3b8',
    fontSize: 15,
    textDecorationLine: 'underline',
  },
});