import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [aberta, setAberta] = useState(true);
  const [turno, setTurno] = useState('Manhã');

  function alternarStatus() {
    setAberta(!aberta);
  }

  function alternarTurno() {
    setTurno(turno === 'Manhã' ? 'Tarde' : 'Manhã');
  }

  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Controle de Turno</Text>

      <View style={[styles.cartao, aberta ? styles.cartaoAberto : styles.cartaoFechado]}>
        <Text style={styles.statusTexto}>
          {aberta ? '🟢 LOJA ABERTA' : '🔴 LOJA FECHADA'}
        </Text>
        <Text style={styles.descricao}>
          {aberta
            ? 'Pronta para registrar vendas e movimentar estoque.'
            : 'Vendas pausadas no momento.'}
        </Text>
      </View>

      <TouchableOpacity style={styles.botao} onPress={alternarStatus}>
        <Text style={styles.botaoTexto}>
          {aberta ? 'Fechar Loja' : 'Abrir Loja'}
        </Text>
      </TouchableOpacity>

      <View style={styles.caixaTurno}>
        <Text style={styles.textoTurno}>Período atual: {turno}</Text>
      </View>

      <TouchableOpacity style={styles.botaoSecundario} onPress={alternarTurno}>
        <Text style={styles.botaoSecundarioTexto}>Trocar Turno</Text>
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
    marginBottom: 24,
  },
  cartao: {
    width: '100%',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
  },
  cartaoAberto: {
    backgroundColor: '#064e3b',
    borderColor: '#10b981',
  },
  cartaoFechado: {
    backgroundColor: '#7f1d1d',
    borderColor: '#ef4444',
  },
  statusTexto: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  descricao: {
    fontSize: 15,
    color: '#e2e8f0',
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#38bdf8',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  botaoTexto: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 'bold',
  },

  caixaTurno: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: '#1e293b',
  },
  textoTurno: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '600',
  },
  botaoSecundario: {
    marginTop: 12,
    backgroundColor: '#334155',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  botaoSecundarioTexto: {
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '600',
  },
});