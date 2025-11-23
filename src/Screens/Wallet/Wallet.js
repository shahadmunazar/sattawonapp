
// import React from 'react';
// import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import { useNavigation } from '@react-navigation/native';
// import image from '../../assests/wallet.png';

// const Wallet = () => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
//       {/* <Text style={styles.heading}>Add Money</Text>

//       <View style={styles.cardRow}>
//         <TouchableOpacity
//           style={styles.card}
//           onPress={() => navigation.navigate('AddMoney')}
//         >
//           <Icon name="credit-card" size={30} color="#000" style={styles.icon} />
//           <Text style={styles.cardText}>UPI</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.card}
//           onPress={() => navigation.navigate('AddMoney')}
//         >
//           <Icon name="credit-card" size={30} color="#000" style={styles.icon} />
//           <Text style={styles.cardText}>PayTM</Text>
//         </TouchableOpacity>
//       </View> */}

//       <Text style={styles.heading}>Withdraw Money</Text>
//       <View style={styles.cardRow}>
//         <TouchableOpacity
//           style={styles.card}
//           onPress={() => navigation.navigate('WithdrawMoney', { method: 'bank' })}
//         >
//           <Icon name="bank" size={30} color="#000" style={styles.icon} />
//           <Text style={styles.cardText}>Bank</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.card}
//           onPress={() => navigation.navigate('WithdrawMoney', { method: 'upi' })}
//         >
//           <Icon name="credit-card" size={30} color="#000" style={styles.icon} />
//           <Text style={styles.cardText}>UPI</Text>
//         </TouchableOpacity>
//       </View>

//       {/* <View style={styles.cardRow}>
//         <TouchableOpacity
//           style={styles.card}
//           onPress={() => navigation.navigate('WithdrawMoney', { method: 'upi' })}
//         >
//           <Icon name="google-wallet" size={30} color="#000" style={styles.icon} />
//           <Text style={styles.cardText}>Google Pay</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.card}
//           onPress={() => navigation.navigate('WithdrawMoney', { method: 'upi' })}
//         >
//           <Icon name="credit-card" size={30} color="#000" style={styles.icon} />
//           <Text style={styles.cardText}>PhonePe</Text>
//         </TouchableOpacity>
//       </View> */}

//       <Image
//         source={image} // No need for { uri: image } when using a local image
//         style={styles.atmImage}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#fff',
//   },
//   heading: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     marginTop: 16,
//     color: 'gray'
//   },
//   cardRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   card: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#fff',
//     padding: 10,
//     margin: 10,
//     borderRadius: 8,
//     elevation: 3,
//   },
//   icon: {
//     marginBottom: 8,
//     color: '#002537'
//   },
//   cardText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: '#000'
//   },
//   atmImage: {
//     width: '100%',
//     height: '50%',
//     resizeMode: 'contain',
//     marginTop: 16,
//   },
// });

// export default Wallet;

import React ,{useEffect ,useState,useCallback} from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation ,useFocusEffect} from '@react-navigation/native';
import image from '../../assests/wallet.png';
import { LoginUser } from '../../Redux/Reducers/AuthSlice';
import { useSelector,useDispatch } from 'react-redux';

const Wallet = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {result: resultLoginUser } = useSelector((state) => state.login.LoginUser); 
  console.log("dkfaegfiue",resultLoginUser);

    useFocusEffect(
      useCallback(() => {
        // fetchBalance();
        dispatch(LoginUser());
      }, [])
    );

  return (
    <View style={styles.container}>
      <View style={styles.walletSection}>
        <Text style={styles.userText}>{resultLoginUser?.data?.name}</Text>
        <Text style={styles.balance}>{ resultLoginUser?.data?.balance}</Text>
        <Text style={styles.balanceLabel}>Wallet Balance</Text>
        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.actionButton}    onPress={() => navigation.navigate('WithdrawMoney', { method: 'bank' })}>
            <Text style={styles.buttonText}>Bank</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}  onPress={() => navigation.navigate('WithdrawMoney', { method: 'upi' })}>
            <Text style={styles.buttonText}>UPI</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.statement}>Statement</Text>
      
      <Image source={image} style={styles.atmImage} />
      {/* <Text style={styles.walletText}>Any Wallet Here With Low Capacity</Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(230, 248, 246, 0.6)', // 0.6 reduces opacity
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#000',
  },
  walletSection: {
    width: '100%',
    backgroundColor: '#007AFF',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  userText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: 'bold',
  },
  balance: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFF',
    marginTop: 5,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  actionButton: {
    backgroundColor: '#FFF',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    flex: 1,
    alignItems: 'center',
    margin: 5,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statement: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'green',
    marginTop: 20,
  },
  atmImage: {
    width: "100%",
    height: 350,
    resizeMode: 'contain',
    marginTop: 50,
  },
  walletText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default Wallet;
