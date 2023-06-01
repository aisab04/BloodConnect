import React from "react";
import { StyleSheet, View, Image, Dimensions} from "react-native";


const ImageDetail=props=>{
    return <View>
        <Image style={styles.image} source={props.imageSource}></Image>
 </View>
};
 const styles=StyleSheet.create({
    image: {
    resizeMode:"cover",
    height:250,
    width:Dimensions.get('window').width,
  },});


export default ImageDetail;