import { Platform, StyleSheet, Text, View,ViewStyle } from 'react-native'
import React, { ReactNode } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppColors } from '../../styles/colors'
import { StatusBar } from 'expo-status-bar'

interface AppSaveViewProps{
    children:ReactNode,
    style:ViewStyle
}
const AppSaveView = ({children, style}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container,style}>{Children}</View>
    </SafeAreaView>
  )
}

export default AppSaveView

const styles = StyleSheet.create({
    safeArea:{
        flex:1,
        backgroundColor:AppColors.gray,
        paddingTop:Platform.OS==="android"?StatusBar.currentHeight:0||0
    },
    container:{
        flex:1,
    },
})