/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, PermissionsAndroid } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import messaging from '@react-native-firebase/messaging';


function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const requestPermisssion = async () =>{
    try{
      const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS)
      if(result === PermissionsAndroid.RESULTS.GRANTED){
        requestToken()
      } else {
        console.log("Permission Denied")
      }
    } catch(error) {
      console.log(error)
    }
  }

  const requestToken = async () =>{
    try{
      await messaging().registerDeviceForRemoteMessages();
      const token = await messaging().getToken();
      console.log("token ==>", token);
    } catch(error){
      console.log(error)
    }
  }

  useEffect(()=>{
    requestPermisssion()
  },[])

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
