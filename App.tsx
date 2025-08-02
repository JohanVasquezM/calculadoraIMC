import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Button } from 'react-native'
import { ResultadoIMC } from './componentes/ResultadoIMC'

export default function App() {
  //Desestructuración de Arrays
  const [peso, setPeso] = useState(70)         //Peso inicial del usuario en kilogramos (kg)
  const [altura, setAltura] = useState(1.70)    //Altura inicial del usuario en metros (m)
  const [imc, setImc] = useState(0)
  const [categoria, setCategoria] = useState('')

  useEffect(() => {
    const calcularIMC = () => {
      const resultado = peso / (altura * altura)
      setImc(resultado)

      if (resultado < 18.5) {
        setCategoria('Bajo peso')
      } else if (resultado >= 18.5 && resultado <= 24.9) {
        setCategoria('Peso normal')
      } else if (resultado >= 25 && resultado <= 29.9) {
        setCategoria('Sobrepeso')
      } else {
        setCategoria('Obesidad')
      }
    }

    calcularIMC()
  }, [peso, altura])  //Se ejecuta cada vez que cambia el peso o la altura

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Calculadora de IMC</Text>

      <Text style={styles.subtitulo}>Peso: {peso} kg</Text>
      <View style={styles.botones}>
        <Button title="-1 KG" onPress={() => setPeso(p => p - 1)} />
        <Button title="+1 KG" onPress={() => setPeso(p => p + 1)} />
      </View>

      <Text style={styles.subtitulo}>Altura: {Math.round(altura * 100)} cm</Text>
      <View style={styles.botones}>
        <Button title="-1 CM" onPress={() => setAltura(a => parseFloat((a - 0.01).toFixed(2)))} />
        <Button title="+1 CM" onPress={() => setAltura(a => parseFloat((a + 0.01).toFixed(2)))} />
      </View>

      <ResultadoIMC imc={imc} categoria={categoria} />
    </View>
  )
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff'
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  subtitulo: {
    fontSize: 18,
    marginTop: 10,
    textAlign: 'center'
  },
  botones: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    marginBottom: 10
  }
})
