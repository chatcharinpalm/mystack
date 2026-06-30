import { Stack } from "expo-router";

export default function RootLayout() {
  return( 
  <Stack screenOptions={
    {
      headerStyle:{backgroundColor: 'green'},
      headerTintColor: 'White',
    }


  }>
      <Stack.Screen name='index' />
      <Stack.Screen name='education' />
      <Stack.Screen name='contact' />
    </Stack>
  )
}
