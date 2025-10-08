import { Link } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useEffect, useRef } from 'react';

const Home = () => {
  // 🔹 subtle glowing pulse effect for the title
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, []);

  const shadowGlow = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#00BFFF', '#00FFFF'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Animated.Text style={[styles.title, { textShadowColor: shadowGlow }]}>
          𝙾𝚏𝚏𝚝𝚛𝚊𝚌𝚔
        </Animated.Text>

        <Text style={styles.subtitle}>Stay focused. Track your goals.</Text>

        <Link href="/goals" asChild>
          <TouchableOpacity style={styles.buttonPrimary}>
            <Text style={styles.buttonText}>View Your Goals</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/goals/create" asChild>
          <TouchableOpacity style={styles.buttonSecondary}>
            <Text style={styles.buttonText}>Add a New Goal</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#050A1A', // darker cyberpunk base
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'rgba(15, 25, 45, 0.9)',
    width: '85%',
    borderRadius: 22,
    paddingVertical: 50,
    alignItems: 'center',
    shadowColor: '#00FFFF',
    shadowOpacity: 0.6,
    shadowRadius: 18,
    elevation: 12,
    borderWidth: 1.5,
    borderColor: '#00E5FF',
  },
  title: {
    fontSize: 38,
    fontWeight: '900',
    color: '#00E5FF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#80F6FF',
    marginBottom: 35,
    textAlign: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#00BFFF',
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#00FFFF',
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 10,
  },
  buttonSecondary: {
    backgroundColor: '#0077FF',
    paddingVertical: 14,
    borderRadius: 10,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#00E5FF',
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 10,
  },
  buttonText: {
    color: '#E0FFFF',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
    textShadowColor: '#00FFFF',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
});

export default Home;
