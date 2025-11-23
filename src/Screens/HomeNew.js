
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView, ActivityIndicator, Animated, TouchableOpacity, Share, Linking, RefreshControl, BackHandler, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { LoginUser } from '../Redux/Reducers/AuthSlice';
import { useSelector, useDispatch } from 'react-redux';

const HomeNew = () => {
  const [currentTime, setCurrentTime] = useState('');
  const [data, setData] = useState([]);
  const [dataContent, setDataContent] = useState([]);
  const [optenData, setOptenData] = useState({});
  const [loading, setLoading] = useState(true); // Loading state
  const [refreshing, setRefreshing] = useState(false); // Refreshing state

  const dispatch = useDispatch();
  // Animation setup
  const blinkAnimation = useState(new Animated.Value(1))[0];

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formattedTime = now.toLocaleTimeString();
      setCurrentTime(formattedTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchData();
      fetchContent();
    }, [])
  );

  // Inside your component:
  // const route = useRoute();
  const navigation = useNavigation();
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        const state = navigation.getState();
        const currentRoute = state?.routes[state.index]?.name;

        console.log('Current Route:', currentRoute); // Debugging

        if (currentRoute === 'Home') { // Change "Home" to your actual tab name
          Alert.alert(
            'Exit App',
            'Are you sure you want to exit?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Yes', onPress: () => BackHandler.exitApp() },
            ],
            { cancelable: true }
          );
          return true; // Prevent default back behavior
        }
        return false; // Normal back action for other screens
      };

      const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

      return () => backHandler.remove(); // Cleanup
    }, [navigation])
  );

  const fetchData = async () => {
    const token = await AsyncStorage.getItem('userToken');
    try {
      if (!refreshing) {
        setLoading(true); // Start loading only if not refreshing
      }
      const response = await fetch('https://liveapi.sattawon.com/api/user/numbers-history', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      setData(result.data.results || []); // Adjust based on actual API response structure
      setOptenData(result.data.category || {}); // Adjust based on actual API response structure
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false); // End loading
      setRefreshing(false); // End refreshing
    }
  };

  const fetchContent = async () => {
    const token = await AsyncStorage.getItem('userToken');
    try {
      if (!refreshing) {
        setLoading(true); // Start loading only if not refreshing
      }
      const response = await fetch('https://liveapi.sattawon.com/api/user/home-content', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      // console.log("balnace aya ki nhi " , result);

      setDataContent(result?.data || []); // Adjust based on actual API response structure
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false); // End loading
      setRefreshing(false); // End refreshing
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
    fetchContent();
    dispatch(LoginUser());
  };

  const checkAuthToken = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      console.log("Token:", token);

      if (token) {
        // Make API call to check user session
        const response = await fetch('https://liveapi.sattawon.com/api/user/check-user-session', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`, // Use the token in the Authorization header
          },
        });

        console.log("Checking session...", response);
        if (response.ok) {
          const data = await response.json();
          console.log("kya h isme ", data.status);
          if (data.status == 200) {
            // Navigate to BottomNavigation if the session is valid
            // setTimeout(() => {
            //   navigation.navigate('BottomNavigation');
            // }, 1000);
          } else {
            // Navigate to Login if the session is invalid
            setTimeout(() => {
              navigation.navigate('Login');
            }, 1000);
          }
        } else {
          Alert.alert('Session Check Failed', 'Unable to verify your session. Please log in again.');
          setTimeout(() => {
            navigation.navigate('Login');
          }, 1000);
        }
      }
    } catch (error) {
      console.error('Error during session check:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
      setTimeout(() => {
        navigation.navigate('Login'); // Default fallback
      }, 1000);
    }
  };

  useFocusEffect(useCallback(() => {
    checkAuthToken();
  }, []));

  const handleHelp = () => {
    const phoneNumber = '9718487696'; // Replace with the desired phone number
    const message = 'Help needed';

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    Linking.openURL(url).catch(err => console.error('An error occurred', err));
  };
  // const handleTelegram = () => {
  //   // const telegramUsername = 'Sw_king_007'; // Replace with actual username or group link
  //   const url = `https://t.me/Sw_king_007`;

  //   Linking.openURL(url).catch(err => console.error('An error occurred', err));
  // };

  useEffect(() => {
    // Set up blinking animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnimation, {
          toValue: 0.5,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(blinkAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [blinkAnimation]);

  // const renderItem = ({ item }) => (
  //   <View style={styles.row}>
  //     <Text style={styles.cell}>{item.category_name || 'N/A'}</Text>
  //     <Text style={styles.cell}>{item.yesterday_number || '0'}</Text>
  //     <Text style={styles.cell}>{item.today_number || '0'}</Text>
  //   </View>
  // );
  const colors = ['#006884', '#00909E', '#B00051', '#6E006C', '#5B5B5B', "#91278F", '#19A2DE', '#319A31', '#00AAAD', '#9C5100', "#008A00", '#825A2C', '#D80073', '#6D8764'];
  const CardItem = ({ item, index }) => (
    <View style={[styles.cards, { backgroundColor: colors[index % colors.length] }]}>
      <Text style={styles.cell}>{item.category_name || 'N/A'}</Text>
      <Text style={styles.cell}>{item.yesterday_number || '0'}</Text>
      <Text style={styles.cell}>{item.today_number || '0'}</Text>
    </View>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.scrollViewContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.cardMain}>
          <View style={styles.card}>
            <Text style={styles.time}>{optenData?.open_time}</Text>
            <Text style={styles.heading}>{optenData?.name}</Text>
            <Animated.Text
              style={[
                styles.number,
                {
                  opacity: blinkAnimation,
                },
              ]}
            >
              {optenData?.now_open_number}
            </Animated.Text>

          </View>
          <View style={styles.card2}>
            <Text style={styles.heading2}>
              {dataContent?.map((item, i) => (
                <Text key={i}>{i + 1} - {item.content_name} </Text>
              ))}
            </Text>
          </View>
          <View style={styles.card3}>
            <View style={styles.headerContainer}>
              {/* <Text style={styles.header}>Result Chart's</Text> */}
              {/* <Text style={styles.header}>HEX CODES 👇👇</Text>  */}
            </View>
            {/* <View style={styles.separator} /> */}
            {/* <View style={styles.tableHeader}>
              <Text style={styles.tableHeaderText}>Game Name</Text>
              <Text style={styles.tableHeaderText}>Yesterday</Text>
              <Text style={styles.tableHeaderText}>Today</Text>
            </View> */}
            <FlatList
              data={data}
              renderItem={({ item, index }) => <CardItem item={item} index={index} />}
              keyExtractor={(item, index) => index.toString()}
              horizontal // Enables horizontal scrolling
              showsHorizontalScrollIndicator={false} // Hides the scrollbar
              style={styles.list}
            />
          </View>
        </View>
      </ScrollView>
      {/* Telegram Icon */}
      {/* <TouchableOpacity style={[styles.helpIconContainer, styles.telegramIcon]} onPress={handleTelegram}>
        <Icon name="send" size={30} color="#fff" />
      </TouchableOpacity> */}

      {/* Help Icon */}
      <TouchableOpacity style={styles.helpIconContainer} onPress={handleHelp}>
        <Icon name="question-circle" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollViewContent: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 0,
    backgroundColor: "#fff"
  },
  cardMain: {
    backgroundColor: "#fff",
    margin: 10,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
  },
  helpIconContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#25D366', // WhatsApp #002537 color
    borderRadius: 50,
    padding: 10,
    elevation: 5,
  },
  card: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    // width: '90%',
    margin: '5%',
    marginTop: 80,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
  },
  card2: {
    // backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    // width: '90%',
    margin: '5%',
    // elevation: 3,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.8,
    // shadowRadius: 2,
  },
  heading: {
    color: '#ffffff',
    fontSize: 40,
    marginBottom: 0,
    fontWeight: 'bold',
  },
  number: {
    color: '#ffffff',
    fontSize: 70,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  time: {
    color: '#fff',
    fontSize: 18,
  },
  heading2: {
    color: '#000',
    fontSize: 19,
    fontWeight: '400',
    // marginBottom: 5,
    textAlign: 'center',
  },
  card3: {
    // backgroundColor: 'white',
    // padding: 0,
    // borderRadius: 10,
    // width: '90%',
    margin: '1%',
    // elevation: 3,
    // shadowColor: '#000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.8,
    // shadowRadius: 2,
  },
  headerContainer: {
    // backgroundColor: '#002537',
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    padding: 10,
  },
  header: {
    textAlign: 'center',
    color: '#000',
    fontSize: 28,
    marginBottom: 10
  },
  separator: {
    height: .5,
    backgroundColor: 'white',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#002537',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  tableHeaderText: {
    flex: 1,
    color: 'white',
    textAlign: 'center',
    fontSize: 18
  },
  list: {
    marginTop: 10,
    color: "black"
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    color: "#fff",
    padding: 2
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  scrollContainer: {
    paddingVertical: 10,
  },
  cards: {
    width: 150,
    height: 100,
    padding: 15,
    marginRight: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    alignItems: 'center',
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: "white"
  },
  // telegramIcon: {
  //   bottom: 80, // Adjust position to avoid overlap
  //   backgroundColor: '#0088cc', // Telegram blue color
  // },
  
});


export default HomeNew;
