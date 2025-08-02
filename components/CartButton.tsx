import { View, Text, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { images } from '@/constants';

export default function CartButton() {
  const totalItems = 10; // This would typically come from a state or context
  return (
    <TouchableOpacity className="cart-btn">
      <Image source={images.bag} className="size-5" resizeMode="contain" />

      {totalItems > 0 && (
        <View className="cart-badge">
          <Text className="small-bold text-white">{totalItems}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
