import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function Financing() {
  const [value, setValue] = useState<string>("");
  const [months, setMonths] = useState<string>("");
  const [yearlyRate, setYearlyRate] = useState<string>("");
  const [installment, setInstallment] = useState<number | null>(null);

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  }

  function calculateInstallment() {
    const principal = parseFloat(value) || 0;
    const numMonths = parseInt(months) || 0;
    const rate = parseFloat(yearlyRate) || 0;

    if (principal <= 0 || numMonths <= 0 || rate <= 0) {
      setInstallment(null);
      return;
    }

    const monthlyRate = Math.pow(1 + rate / 100, 1 / 12) - 1;
    const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, numMonths);
    const denominator = Math.pow(1 + monthlyRate, numMonths) - 1;
    const pmt = numerator / denominator;

    setInstallment(pmt);
  }

  return (
    <View style={styles.bloco}>
      <Text style={styles.title}>Simulador de Financiamento</Text>

      <TextInput
        style={styles.input}
        placeholder="Valor do Bem (R$)"
        keyboardType="numeric"
        value={value}
        onChangeText={setValue}
      />

      <TextInput
        style={styles.input}
        placeholder="Parcelas (meses)"
        keyboardType="numeric"
        value={months}
        onChangeText={setMonths}
      />

      <TextInput
        style={styles.input}
        placeholder="Taxa ao ano (%)"
        keyboardType="numeric"
        value={yearlyRate}
        onChangeText={setYearlyRate}
      />

      <TouchableOpacity style={styles.btn} onPress={calculateInstallment}>
        <Text style={styles.textoBtn}>Calcular Parcela</Text>
      </TouchableOpacity>

      {installment !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>Valor da Parcela:</Text>
          <Text style={styles.resultValue}>{formatCurrency(installment)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bloco: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: 40,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    width: "100%",
  },
  btn: {
    backgroundColor: "#5599AA",
    width: "100%",
    padding: 15,
    marginTop: 10,
    borderRadius: 5,
  },
  textoBtn: {
    color: "#FFF",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  resultContainer: {
    marginTop: 30,
    alignItems: "center",
  },
  resultText: {
    fontSize: 18,
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#5599AA",
  },
});
