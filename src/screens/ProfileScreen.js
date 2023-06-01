import React, {useState, useEffect} from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, ActivityIndicator } from 'react-native'
import {firebase} from '../../firebase';

const ProfileScreen = () => {
  const currentUser = firebase.auth().currentUser;
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        if (currentUser) {
          const doc = await firebase.firestore().collection('users').doc(currentUser.uid).get();
          if (doc.exists) {
            setProfile(doc.data());
          }
        }
      } catch (error) {
        console.log('Greška pri učitavanju profila:', error.message);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const fullName = profile
    ? `${profile.name || ''} ${profile.surname || ''}`.trim()
    : (currentUser?.displayName || '');
  const displayName = fullName || currentUser?.email || 'Guest';
  const bloodType = profile?.bloodType;

  return (
    <View style={styles.container}>
      <View style={styles.header}></View>
      <Image
        style={styles.avatar}
        source={require('../../assets/blood.webp')}
      />
      <View style={styles.body}>
        <View style={styles.bodyContent}>
          <Text style={styles.name}>{displayName}</Text>
          {loading ? (
            <ActivityIndicator style={{marginTop:10}} color="#8b0000" />
          ) : bloodType ? (
            <View style={styles.bloodBadge}>
              <Text style={styles.bloodBadgeText}>{bloodType}</Text>
            </View>
          ) : null}
          {profile?.email ? <Text style={styles.infoText}>{profile.email}</Text> : null}
          {profile?.phone ? <Text style={styles.infoText}>{profile.phone}</Text> : null}
        </View>
      </View>
    </View>
  )
}

export default ProfileScreen;

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#4A0404',
    height: 200,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 63,
    borderWidth: 4,
    borderColor: 'white',
    marginBottom: 10,
    alignSelf: 'center',
    position: 'absolute',
    marginTop: 130,
  },

  body: {
    marginTop: 40,
  },
  bodyContent: {
    alignItems: 'center',
    padding: 30,
  },
  name: {
    fontSize: 28,
    color: '#696969',
    fontWeight: '600',
  },
  bloodBadge: {
    marginTop: 12,
    backgroundColor: '#8b0000',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 6,
  },
  bloodBadgeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  infoText: {
    marginTop: 8,
    color: '#8a8a8a',
    fontSize: 15,
  },
})
