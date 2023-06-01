import React, {useState, useEffect} from "react";
import {View, Text, StyleSheet, Dimensions, Image, ScrollView, ActivityIndicator} from 'react-native';
import { AlertTriangle, CheckCircle} from "react-native-feather";
import {firebase} from '../../../firebase';

const Cards=()=>{
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = firebase.firestore().collection('requests')
            .onSnapshot((snapshot) => {
                const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                items.sort((a, b) => (b.urgent === true) - (a.urgent === true));
                setRequests(items);
                setLoading(false);
            }, (error) => {
                console.log('Greška pri učitavanju zahtjeva:', error.message);
                setLoading(false);
            });
        return () => unsubscribe();
    }, []);

    if (loading) {
        return (
            <View style={{paddingVertical:40}}>
                <ActivityIndicator color="#8b0000" size="large" />
            </View>
        );
    }

    return (
        <ScrollView scrollIndicatorInsets={{ right: 1 }}>
            <Text style={{fontSize:30, fontWeight:'800',textAlign:'center'}}>Latest Info</Text>
            {requests.length === 0 ? (
                <Text style={styles.emptyText}>Trenutno nema aktivnih zahtjeva za krv.</Text>
            ) : (
                requests.map(item => (
                    <View key={item.id} style={styles.cardContainer}>
                        <Image style={styles.imageStyle} source={require('../../../assets/wp2962662.jpg')} />
                        <View style={styles.infoStyle}>
                            <Text style={styles.titleStyle}> {item.bloodType} blood required</Text>
                            <View style={{ flexDirection: 'row', alignItems:'center' }}>
                                <Text style={styles.status}> Status: {item.urgent ? 'Emergency' : 'Uobičajeno'}</Text>
                                {item.urgent
                                    ? <AlertTriangle stroke="red" fill="#fff" width={32} height={20} />
                                    : <CheckCircle stroke="#9be29b" width={22} height={18} />}
                            </View>
                            {item.date ? <Text style={{color:'#fff',fontWeight:'300',paddingLeft:4}}>Date: {item.date}</Text> : null}
                        </View>
                    </View>
                ))
            )}
        </ScrollView>
    );
}
const deviceWidth=Math.round(Dimensions.get('window').width);
const radius=20;
const styles=StyleSheet.create(
    {
        emptyText:{
            textAlign:'center',
            color:'#888',
            marginTop:40,
            fontSize:16,
        },
        cardContainer:{
   width:380,
   marginLeft:18,
   backgroundColor: '#8B0000',
   height:200,
   marginTop:20,
   borderRadius:20,
   shadowColor:'#000',
   shadowOffset:{
    width:5,
    height:5,
   },
   shadowOpacity:0.75,
   elevation:9,
        },
        imageStyle:{
height: 130,
width: 380,
borderTopLeftRadius:radius,
borderTopRightRadius:radius,
opacity:0.9,
        },
    titleStyle:{
        fontSize:20,
        fontWeight: '800',
        color:"#fff"
        },
        infoStyle:{
            marginHorizontal:10
        },
        status:{
          fontWeight:'400',
          color:'#fff',
           fontSize:15,
        },
    }
)
export default Cards;
