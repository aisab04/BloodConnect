import React, {useState, useEffect} from "react";
import { Text, View, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator, Linking } from "react-native";
import { parseRssFeed } from '../utils/parseRss';

const NEWS_FEED_URL = 'https://www.ztmfbih.ba/index.php?option=com_content&view=category&layout=blog&id=87&format=feed&type=rss';

const HomeScreen = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const response = await fetch(NEWS_FEED_URL);
        const xml = await response.text();
        const items = parseRssFeed(xml);
        setNews(items);
      } catch (e) {
        console.log('Greška pri učitavanju vijesti:', e.message);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    loadNews();
  }, []);

  return (
    <ScrollView style={{flex:1, backgroundColor:'#fff'}}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Novosti</Text>
        <Text style={styles.headerSubtitle}>Zavod za transfuzijsku medicinu FBiH</Text>
      </View>
      {loading ? (
        <ActivityIndicator color="#8b0000" size="large" style={{marginTop:40}} />
      ) : error || news.length === 0 ? (
        <Text style={styles.emptyText}>Trenutno nije moguće učitati vijesti sa ztmfbih.ba. Provjeri internet konekciju.</Text>
      ) : (
        news.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card} onPress={() => item.link && Linking.openURL(item.link)}>
            {item.image ? <Image source={{uri:item.image}} style={styles.cardImage} /> : null}
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              {item.description ? (
                <Text style={styles.cardDescription} numberOfLines={3}>{item.description}</Text>
              ) : null}
            </View>
          </TouchableOpacity>
        ))
      )}
      <View style={{height:30}} />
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
    fontSize: 28,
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
  card: {
    marginHorizontal: 18,
    marginTop: 18,
    backgroundColor: '#f7f7f7',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width:0, height:2},
    shadowOpacity: 0.1,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 14,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#333',
  },
  cardDescription: {
    marginTop: 6,
    fontSize: 14,
    color: '#666',
  },
});

export default HomeScreen;
