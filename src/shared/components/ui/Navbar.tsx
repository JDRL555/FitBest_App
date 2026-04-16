import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { ArrowLeft } from '@nandorojo/heroicons/24/solid'
import { useNavigation } from '@react-navigation/native'

type Props = {
  text: string
}

export default function Navbar({ text }: Props) {
  const navigate = useNavigation()
  return (
    <View className='flex-row justify-between items-center pt-16 px-6'>
      <TouchableOpacity 
        className='flex w-20'
        onPress={() => navigate.goBack()}
      >
        <ArrowLeft color="white" width={25} height={25} />
      </TouchableOpacity>
      <Text className='text-3xl text-white w-fit'>
        { text }
      </Text>
    </View>
  )
}
