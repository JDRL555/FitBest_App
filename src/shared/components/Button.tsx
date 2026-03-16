import React from 'react'
import { TouchableOpacity, Text } from 'react-native'

type Props = {
  text: string,
}

export default function Button({ text }: Props) {
  return (
    <TouchableOpacity className="bg-primary p-3 mt-3 rounded-lg">
      <Text className="text-white text-lg">
        {text}
      </Text>
    </TouchableOpacity>
  )
}
