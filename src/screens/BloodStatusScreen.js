import React, {useState, useEffect} from "react";
import { Text, View, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, Linking } from "react-native";
import { AlertTriangle } from "react-native-feather";
import { parseBloodReserves } from '../utils/parseRss';

const SOURCE_URL = 'https://www.ztmfbih.ba/';

const getBarColor = (percentage) => {
  if (percentage <= 10) return '#8b0000';
  if (percentage <= 20) return '#d98c3f';
  return '#3f8f4f';
};

const BloodStatusScreen = () => {
  const [reserves, setReserves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadReserves = async () => {
      try {
        const response = await fetch(SOURCE_URL);
        const html = await response.text();
        const items = parseBloodReserves(html);
        items.sort((a, b) => a.percentage - b.percentage);
        setReserves(items);
      } catch (e) {
        console.log('Greška pri učitavanju stanja krvi:', e.message);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    loadReserves();
  }, []);

  return (
    <ScrollView style={{flex:1, backgroundColor:'#fff'}}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Stanje krvnih rezervi</Text>
        <Text style={styles.headerSubtitle}>Uživo podaci sa ztmfbih.ba</Text>
      </View>

      {loading ? (
        <ActivityIndicator color="#8b0000" size="large" style={{marginTop:40}} />
      ) : error || reserves.length === 0 ? (
        <Text style={styles.emptyText}>Trenutno nije moguće učitati podatke sa ztmfbih.ba. Provjeri internet konekciju.</Text>
      ) : (
        <View style={{padding:20}}>
          {reserves.map((item) => (
            <View key={item.type} style={styles.row}>
              <View style={styles.rowHeader}>
                <Text style={styles.bloodType}>{item.type}</Text>
                {item.percentage <= 10 ? <AlertTriangle stroke="#8b0000" width={18} height={18} /> : null}
                <Text style={styles.percentageText}>{item.percentage}%</Text>
              </View>
              <View style={styles.barBackground}>
                <View style={[styles.barFill, {width:`${item.percentage}%`, backgroundColor:getBarColor(item.percentage)}]} />
              </View>
            </View>
          ))}
          <TouchableOpacity onPress={() => Linking.openURL(SOURCE_URL)} style={{marginTop:20}}>
            <Text style={styles.sourceLink}>Izvor: ztmfbih.ba →</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#8b0000',
    padding: 24,
    paddingTop: 30,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: '#f2d5d5',
    fontSize: 14,
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    marginTop: 40,
    paddingHorizontal: 30,
  },
  row: {
    marginBottom: 18,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  bloodType: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    width: 50,
  },
  percentageText: {
    marginLeft: 'auto',
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  barBackground: {
    height: 14,
    borderRadius: 7,
    backgroundColor: '#eee',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 7,
  },
  sourceLink: {
    textAlign: 'center',
    color: '#8b0000',
    fontWeight: '500',
  },
});

export default BloodStatusScreen;
