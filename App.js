import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View,  } from 'react-native';

export default function App() {
  //contador vai comçar no 0
  const [contador,setContador] = useState(0)
//acrecentar mais 1
  const handleIncrement = () => {
    setContador(contador+1);
  };
    const handleDecrement = () => {
      //se o contador for maior que 0 subtrai 1
      contador>0 && setContador(contador-1);
  };

  const handleReset = () => {
    //fala que a varialvel é zero
     setContador(0);
};

  return (
    <View style={styles.container}>
       <View style={styles.card}> 
      <Text style={styles.title}>Contador</Text>
      
      <Text style={styles.CounterText} >{contador}</Text>
      </View>
      <View style={styles.buttonContainer}>
      
        {/* quando clicar acontece o const do handleincrement la em cima */}
        <TouchableOpacity style={styles.button} onPress={handleIncrement} >
        <Text style={styles.buttonElement}>+</Text>
          <Text style={styles.buttonText}>Aumentar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleDecrement} >
          <Text style={styles.buttonElement}>-</Text>
          <Text style={styles.buttonText}>Diminuir</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={handleReset}>
      <Text style={styles.buttonText}>Zerar </Text> 
      </TouchableOpacity>
      <StatusBar style='auto'/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f20",
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    fontSize:32,
    fontWeight:"bold",
marginBottom:20,
color:'#3c3c3c',
  
  },
  CounterText:{
    fontSize:64,
    fontWeight:"bold",
    color:'#3c3c3c',
    margin:30,
    marginBotton:30,
  },
  card: {
    backgroundColor: "#0f0f20",
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
borderColor:"#7b0000",
borderWidth:2,
    padding:60,
    shadowRadius: 16,
    shadowColor:"#FF0000",
    elevation: 40,
   
  },
  button:{
backgroundColor:"#FF0000",
paddingVertical:20,
paddingHorizontal:30,
borderRadius:10,
marginTop:20,

  },
  buttonText:{
    color:'#d9d9d9',
 
    fontSize:18,
    fontWeight:"bold",
  },
  buttonContainer:{
    flexDirection:"row-reverse",
marginBottom:20,
gap:6,

  },
  resetButton:{
    backgroundColor:"#7b0000"
  },
  buttonElement:{
    paddingHorizontal:30,
    color:'#d9d9d9',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize:30,
    fontWeight:"bold",
  },

});
