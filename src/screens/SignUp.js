import React, {useState} from "react";
import {View, StyleSheet, ScrollView, Text, TouchableOpacity, Dimensions} from 'react-native';
import { TextInput } from "react-native-gesture-handler";
import ImageDetail from "./components/ImageDetail";
import { Check, Eye, EyeOff, CheckCircle, Facebook, Instagram, Twitter} from "react-native-feather";
import {firebase} from '../../firebase';

const SignUp =()=>{
  const[email, setEmail]=useState('');
  const[password, setPassword]=useState('');
  const[name, setName]=useState('');
  const[surname, setSurname]=useState('');
  const[phone, setPhone]=useState('');
  const[blood, setBlood]=useState('');
  const[showPassword, setShowPassword]=useState(false);

  const handleSignUp = async()=>{
    try{
      const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
      await userCredential.user.updateProfile({
        displayName: `${name} ${surname}`.trim()
      });
      await firebase.firestore().collection('users').doc(userCredential.user.uid).set({
        name,
        surname,
        email,
        phone,
        bloodType: blood,
      });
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
        <Text style={{color:"#8b0000", fontSize:34,fontWeight:'700'}}>Sign Up</Text>
        <Text style={styles.text_footer}>First Name</Text>
        <View style={styles.action}>
       <TextInput style={styles.input}
        placeholder="Your name"
        autoCapitalize="none"
        value={name}
        onChangeText={setName} />
        </View>
        <Text style={styles.text_footer}>Last Name</Text>
        <View style={styles.action}>
       <TextInput style={styles.input}
        placeholder="Your surname"
        autoCapitalize="none"
        value={surname}
        onChangeText={setSurname}
        />
        </View>
        <Text style={styles.text_footer}>Email</Text>
        <View style={styles.action}>
       <TextInput style={styles.input}
        placeholder="Your email"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        />
        </View>
        <Text style={styles.text_footer2}>Password</Text>
        <View style={styles.action}>
       <TextInput style={styles.input}
        placeholder="Your password"
        autoCapitalize="none"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!showPassword}/>
        <TouchableOpacity onPress={()=>setShowPassword(!showPassword)}>
        {showPassword ? <EyeOff style={{marginTop:20}}/> : <Eye style={{marginTop:20}}/>}
        </TouchableOpacity>
        </View>
        <Text style={styles.text_footer}>Phone number</Text>
        <View style={styles.action}>
       <TextInput style={styles.input}
       placeholder="Your phone number"
       autoCapitalize="none"
       value={phone}
       onChangeText={setPhone}/>
        </View>
        <Text style={styles.text_footer2}>Blood type</Text>
        <View style={styles.action}>
       <TextInput style={styles.input}
        placeholder="Your blood type"
        autoCapitalize="none"
        value={blood}
        onChangeText={setBlood}/>
        </View>
        <View style={{height:100,justifyContent:"center",alignItems:"center",marginTop:15}}>
        <TouchableOpacity onPress={handleSignUp}> 
<View style={styles.button}><Text style={{textAlign:"center", color:"#fff",fontWeight:'500'}}>Sign Up</Text></View>
    </TouchableOpacity>
        </View>
      </View>
    </View>
    </ScrollView>
);
}

const styles= StyleSheet.create(
    {
        container: {
            justifyContent:"space-around",
            alignItems:"center",
            height:"100%",
            textAlign:"center",
            paddingBottom:300
      
          },
          text_footer:{
           color:"#05375a",
           fontSize:18,
           marginTop:30,
           marginLeft:0,
          },
          text_footer2:{
            color:"#05375a",
            fontSize:18,
            marginTop:20,
            marginLeft:0,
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
            borderBottomColor: '#aaa',
            paddingBottom:5
          },
          action:{
      marginTop:10,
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
    }
) 

export default SignUp;