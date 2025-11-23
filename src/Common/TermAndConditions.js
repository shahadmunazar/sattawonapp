import { View, Text, ScrollView, StyleSheet } from 'react-native';
import React from 'react';

const TermAndConditions = () => {
  return (
    <View style={styles.termsContainer}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {/* Notice Heading */}
        <Text style={styles.noticeTitle}>Notice</Text>

        {/* Terms & Conditions Heading */}
        <Text style={styles.termsTitle}>T&C</Text>

        {/* English Terms */}
        <Text style={styles.termsContent}>10rs Single Jodi Payment = ₹950</Text>
        <Text style={styles.termsContent}>10rs Hurruf (A.B.) Payment = ₹95</Text>
        <Text style={styles.termsContent}>Time of Payment Deposit: 24x7 Available</Text>
        <Text style={styles.termsContent}>Time of Payment Withdrawal: Morning 6:30 AM - 11:00 AM</Text>

        {/* Hindi Content */}
        <Text style={styles.hindiContent}>
          नोट: फरीदाबाद, गाज़ियाबाद, गली, दिल्ली बाजार, श्री गणेश गेम बंद होने से 
          <Text style={styles.boldText}> 30 मिनट </Text> पहले 200 से कोई भी बड़ा घर खेल सकते हैं।  
        </Text>
        
        <Text style={styles.hindiContent}>
          और देशावर में <Text style={styles.boldText}> 2 बजे </Text> से पहले 200 से बड़ा घर खेल सकते हैं।  
        </Text>

        <Text style={styles.hindiContent}>
          उसके बाद 200 तक का ही घर खेले अन्यथा हमारी कोई जिम्मेदारी नहीं होगी।
        </Text>

        {/* Referral Offer */}
        <Text style={styles.referralText}>
          Share & Refer to your friends for earn 5% commission (conditions apply).
        </Text>
        <Text style={styles.referralText}>
          Refer your friends and receive 5% commission lifetime on company profits earned by your refer.
        </Text>

        {/* Monthly Holiday Notice */}
        <Text style={styles.holidayText}>
          हर महीने के आखिरी दिन की छुट्टी रहेगी।
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  termsContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  scrollViewContent: {
    alignItems: 'center',
  },
  noticeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
    textDecorationLine: 'underline',
  },
  termsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  termsContent: {
    fontSize: 16,
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  hindiContent: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#000',
  },
  referralText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginVertical: 10,
  
  },
  holidayText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default TermAndConditions;
