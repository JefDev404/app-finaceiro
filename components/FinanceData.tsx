import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import api from './Api';

export default function FinanceData() {
  const [dados, setDados] = useState<any>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function buscaDados() {
      try {
        const response = await api.get("https://api.hgbrasil.com/finance?key=3e02bfc5 "); 
        setDados(response.data.results);
      } catch (e) {
        setErro("Erro ao buscar dados da API");
        console.error(e);
      }
    }

    buscaDados();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📊 Dados Financeiros</Text>
      {erro && <Text>{erro}</Text>}

      {dados ? (
        <>
          <Text>Dólar: R$ {dados.currencies?.USD?.buy}</Text>
          <Text>Euro: R${dados.currencies?.EUR?.buy}</Text>
          <Text>CDI: {dados.taxes?.[0]?.cdi}%</Text>
          <Text>Selic: {dados.taxes?.[0]?.selic}%</Text>
        </>
      ) : (
        <Text>Carregando...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  titulo: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
});
