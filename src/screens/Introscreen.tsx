import { StyleSheet, Text, View ,Image} from 'react-native'
import React from 'react'
import EdgeLogo from '../assets/EdgeLogo'
import SunImage from '../assets/SunImage';

const Introscreen = () => {
  return (
    <View style={styles.container} >
     <EdgeLogo />
    <SunImage style={styles.sunImage}/>
  </View>
  )
}

export default Introscreen
const styles = StyleSheet.create({
   container: {
    backgroundColor:'#fff',
    flex: 1,
    justifyContent:"center",
    alignItems:"center"
   },
    sunImage:{
  position:"absolute",
  bottom:0,
  right:0
  }

})