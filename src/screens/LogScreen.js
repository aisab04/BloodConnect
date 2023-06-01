import React,{useState} from "react";
import {View, StyleSheet, ScrollView, Text, TouchableOpacity, Dimensions} from 'react-native';
import { TextInput } from "react-native-gesture-handler";
import ImageDetail from "./components/ImageDetail";
import { useNavigation } from "@react-navigation/native";
import {firebase} from '../../firebase';
import { Check, Eye, EyeOff, CheckCircle, Circle, Facebook, Instagram, Twitter} from "react-native-feather";
const LogScreen =()=>{
  const[email, setEmail]=useState('');
  const[password, setPassword]=useState('');
  const[showPassword, setShowPassword]=useState(false);
  const[rememberMe, setRememberMe]=useState(false);
  const navigation = useNavigation();

  const handleSocialPress = (provider)=>{
    alert(`Prijava putem ${provider} je uskoro dostupna.`)
  }

  const handleForgotPassword = async()=>{
    if(!email){
      alert('Prvo upiši svoj email u polje iznad, pa klikni ponovo.');
      return;
    }
    try{
      await firebase.auth().sendPasswordResetEmail(email);
      alert('Poslali smo ti email sa linkom za reset lozinke.');
    } catch(error){
      alert(error.message);
    }
  }

    const loginUser = async(email, password)=>{
      try{
        await firebase.auth().signInWithEmailAndPassword(email,password)
      } catch(error){
        alert(error.message)
      }
    }
return(
    <ScrollView style={{flex:1, backgroundColor:"#ffffff"}}
    showsVerticalScrollIndicator={false}>
       <ImageDetail 
    style={styles.image}
      imageSource={require('../../assets/poz.jpeg')} />
<View style={styles.bottomView}>
      <View style={{padding:40}}>
        <Text style={{color:"#8b0000", fontSize:34, fontWeight:'700'}}>Welcome</Text>
       <View style={{flexDirection:'row', flexWrap:'wrap', marginTop:5}}>
        <Text>Don't have an account? </Text>
        <TouchableOpacity onPress={()=>navigation.navigate('SignUp')}>
          <Text style={{color:'#8b0000', fontStyle:'italic', fontWeight:'600'}}>Register now</Text>
        </TouchableOpacity>
       </View>
        <Text style={styles.text_footer}>Email</Text>
        <View style={styles.action}>
       <TextInput style={styles.input}
        placeholder="Your email"
        autoCapitalize="none"
        onChangeText={(email)=>setEmail(email)}
        />
        <Check style={styles.icon}/>
        </View>
        <Text style={styles.text_footer2}>Password</Text>
        <View style={styles.action2}>
       <TextInput style={styles.input}
        placeholder="Password"
        autoCapitalize="none"
        secureTextEntry={!showPassword}
        onChangeText={(password)=>setPassword(password)}
        />
        <TouchableOpacity onPress={()=>setShowPassword(!showPassword)}>
        {showPassword ? <EyeOff style={styles.icon}/> : <Eye style={styles.icon}/>}
        </TouchableOpacity>
        </View>
        <View style={styles.forgotPass}>
          <View style={{flex:1, flexDirection:"row", alignItems:"center", justifyContent:"space-between"}}>
            <TouchableOpacity onPress={()=>setRememberMe(!rememberMe)} style={{flexDirection:"row", alignItems:"center"}}>
              {rememberMe ? <CheckCircle stroke="#8b0000"/> : <Circle/>}
              <Text style={{marginLeft:10, marginTop:2.5}}>Remember me</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleForgotPassword}>
              <Text style={{marginTop:2.5, color:"#8b0000", fontWeight:'500'}}>Forgot Password</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{height:100,justifyContent:"center",alignItems:"center"}}>
        <TouchableOpacity onPress={()=>loginUser(email,password)}> 
<View style={styles.button}><Text style={{textAlign:"center", color:"#fff",fontWeight:"500"}}>Login</Text></View>
    </TouchableOpacity>
        </View>
        <View style={{flex:1}}>
          <Text style={{textAlign:"center"}}>or Login with</Text>
          <View style={styles.socialLogin}>
            <TouchableOpacity onPress={()=>handleSocialPress('Facebook')}><Facebook stroke="#8b0000"/></TouchableOpacity>
            <TouchableOpacity onPress={()=>handleSocialPress('Instagram')}><Instagram stroke="#8b0000"/></TouchableOpacity>
            <TouchableOpacity onPress={()=>handleSocialPress('Twitter')}><Twitter stroke="#8b0000"/></TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
    </ScrollView>
);
}
const styles = StyleSheet.create({
    container: {
      justifyContent:"space-around",
      alignItems:"center",
      height:"100%",
      textAlign:"center",
      paddingBottom:300

    },
    icon:{
      marginTop:20
    },
    text_footer:{
     color:"#05375a",
     fontSize:18,
     marginTop:55,
     marginLeft:0
    },
    text_footer2:{
      color:"#05375a",
      fontSize:18,
      marginTop:20,
      marginLeft:0
    },
    bottomView:{
      flex: 1.5,
      backgroundColor:"#ffffff",
      bottom:50,
      borderTopStartRadius:60,
      borderTopEndRadius:60
    },
    input: {
      flex:1,
      marginTop: 10,
      paddingLeft:10,
      borderBottomWidth: 1, 
      borderBottomColor: '#aaa'
    },
    action:{
marginTop:10,
flexDirection:"row",
paddingBottom:5
    },
    action2:{
      marginTop:0,
      flexDirection:"row",
      paddingBottom:5
          },
    forgotPass:{
      height:50,
      marginTop:20,
      flexDirection:"row"
    },
    button:{
      borderWidth:1,
      borderRadius:120,
      padding:5,
      margin:10,
      justifyContent:"center",
      backgroundColor:"#8b0000",
      width:Dimensions.get('window').width/2,
      alignSelf:"center",
      height:50,
    },
    socialLogin:{
flexDirection:"row",
flex:1,
justifyContent:"space-around",
marginTop:30
    }
  });

export default LogScreen;