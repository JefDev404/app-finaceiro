import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FinanceData from '../components/FinanceData';

export default function Home(){
    const navigation = useNavigation();
    return(
        <View style={styles.bloco}>
            <Image source={require('../assets/logo.png')} style={styles.logo} />
            <Text style={styles.title}>App Financeiro</Text>
            <Text style={styles.Texto}>Seja bem-vindo ao seu simulador financeiro!</Text>

            <FinanceData />

            <TouchableOpacity 
                style={styles.btn}
                onPress={() => navigation.navigate('Investment' as never)}
            >
                <Text style={styles.textoBtn}>Simulador de Investimento</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                style={styles.btn}
                onPress={() => navigation.navigate('Financing' as never)}
            >
                <Text style={styles.textoBtn}>Simulador de Financiamento</Text>
            </TouchableOpacity>
        </View>
    );
} 

const styles = StyleSheet.create({
    bloco:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        padding: 20
    },
    logo: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    Texto:{
        fontSize: 16,
        marginBottom: 30,
        textAlign: 'center',
    },
    btn:{
       backgroundColor:"#5599AA",
       width:'80%',
       padding:15,
       marginBottom:15,
       borderRadius:10
    },
    textoBtn:{
        color:"#FFF",
        fontSize:16,
        textAlign:'center',
        fontWeight: 'bold',
    }
});