import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Investment() {
  const [initialValue, setInitialValue] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('');
  const [months, setMonths] = useState('');
  const [yearlyRate, setYearlyRate] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculateInvestment = () => {
    const initial = parseFloat(initialValue) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const numMonths = parseInt(months) || 0;
    const rate = parseFloat(yearlyRate) || 0;

    const monthlyRate = Math.pow(1 + rate / 100, 1 / 12) - 1;
    let amount = initial;

    for (let i = 0; i < numMonths; i++) {
      amount = amount * (1 + monthlyRate) + monthly;
    }

    setResult(amount);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simulador de Investimento</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Valor Inicial (R$)"
        keyboardType="numeric"
        value={initialValue}
        onChangeText={setInitialValue}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Aporte Mensal (R$)"
        keyboardType="numeric"
        value={monthlyContribution}
        onChangeText={setMonthlyContribution}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Meses"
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
      
      <TouchableOpacity style={styles.btn} onPress={calculateInvestment}>
        <Text style={styles.textoBtn}>Calcular</Text>
      </TouchableOpacity>
      
      {result !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>Montante Final:</Text>
          <Text style={styles.resultValue}>R$ {result.toFixed(2)}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: 20,
        marginTop: 20
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
        width: '100%'
    },
    btn:{
       backgroundColor:"#5599AA",
       width:'100%',
       padding:15,
       marginTop:10,
       borderRadius:5
    },
    textoBtn:{
        color:"#FFF",
        fontSize:16,
        textAlign:'center',
        fontWeight: 'bold',
    },
    resultContainer: {
        marginTop: 30,
        alignItems: 'center',
    },
    resultText: {
        fontSize: 18,
        marginBottom: 5,
    },
    resultValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#5599AA',
    }
});