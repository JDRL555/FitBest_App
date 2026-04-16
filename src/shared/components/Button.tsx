import React from 'react'
import { TouchableOpacity, Text } from 'react-native'

type Props = {
  text: string,
  onPress: () => void
}

export default function Button({ text, onPress }: Props) {
  return (
    <TouchableOpacity 
      className="bg-primary p-3 mt-3 rounded-lg"
      onPress={onPress}
    >
      <Text className="text-white text-lg">
        {text}
      </Text>
    </TouchableOpacity>
  )
}
