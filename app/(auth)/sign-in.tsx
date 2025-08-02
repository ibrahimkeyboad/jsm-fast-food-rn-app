import { View, Text, Button } from 'react-native';
import React from 'react';
import { router } from 'expo-router';

export default function SignInScreen() {
  return (
    <View>
      <Text>SignInScreen</Text>
      <Button title="Sign up" onPress={() => router.push('/sign-up')} />
    </View>
  );
}
