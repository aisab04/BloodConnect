import React from "react";
import {View, Text, Image, Share} from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { ImageBackground, TouchableOpacity } from "react-native";
import { Share2, LogOut} from "react-native-feather";
import {firebase} from '../../../firebase';
const CustomDrawer=(props)=> {
    const currentUser = firebase.auth().currentUser;
    const displayName = currentUser?.displayName || currentUser?.email || 'Guest';

    const handleShare = async () => {
      try {
        await Share.share({
          message: 'Pridruži se donatorima krvi! Instaliraj aplikaciju i pomozi da spasimo živote. 🩸',
        });
      } catch (error) {
        alert(error.message);
      }
    };

    return(

   <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
            <ImageBackground source={require('../../../assets/valj.png')} style={{ padding: 20, backgroundColor: "#4A0404"}}>
            <Image source={require('../../../assets/blood.webp')} style={{height:80, width:80, borderRadius:40, marginBottom:10}}/>
            <Text style={{color:'#fff', fontSize:20, fontWeight:'800'}}>{displayName}</Text>
            </ImageBackground>
            <View style={{paddingTop:10}}>
            <DrawerItemList {...props} />
            </View>
        </DrawerContentScrollView>
        <View style={{padding:20, borderTopWidth:1, borderTopColor:'#ccc'}}>
            <TouchableOpacity onPress={handleShare} style={{paddingVertical:15}}>
                <View style={{flexDirection:'row', alignItems:"center"}}>
                <Share2 stroke='#8b0000'size={22}/>
                <Text style={{fontSize:15, marginLeft:6, color:'#8b0000',fontWeight:'500'}}>Share</Text>
                </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>firebase.auth().signOut()} style={{paddingVertical:15}}>
                <View style={{flexDirection:'row', alignItems:"center"}}>
                <LogOut stroke='#8b0000'size={22}/>
                <Text style={{fontSize:15, marginLeft:6, color:'#8b0000', fontWeight:'500'}}>Log Out</Text>
                </View>
            </TouchableOpacity>
        </View>
         </View>
    );
}

export default CustomDrawer;