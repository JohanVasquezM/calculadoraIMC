import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

type Props = {
  imc: number
  categoria: string
}

export const ResultadoIMC: React.FC<Props> = ({ imc, categoria }) => {
  return (
    <View style={styles.resultado}>
      <Text style={styles.texto}>IMC: {imc.toFixed(2)}</Text>
      <Text style={styles.texto}>Categoría: {categoria}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  resultado: {
    marginTop: 20,
    alignItems: 'center',
  },
  texto: {
    fontSize: 18,
    fontWeight: 'bold',
  }
})