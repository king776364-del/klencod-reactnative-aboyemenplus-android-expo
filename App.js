import React, { useEffect, useRef, useState } from 'react';
import { BackHandler, Linking, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';

const WEB_APP_URL = process.env.EXPO_PUBLIC_WEB_APP_URL || 'https://8328-i23lx7tcbgtd8sudeywoh-e94d2de2.us5.manus.computer/';

export default function App() {
  const webViewRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true;
      }
      return false;
    });
    return () => subscription.remove();
  }, [canGoBack]);

  if (failed) {
    return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><View style={styles.errorCard}><View style={styles.logo}><Text style={styles.logoText}>أ</Text></View><Text style={styles.title}>تعذر فتح أبو يمن بلاس</Text><Text style={styles.subtitle}>تأكد من اتصال الإنترنت ثم حاول مرة أخرى.</Text><TouchableOpacity style={styles.button} onPress={() => setFailed(false)}><Text style={styles.buttonText}>إعادة المحاولة</Text></TouchableOpacity></View></SafeAreaView>;
  }

  return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><WebView ref={webViewRef} source={{ uri: WEB_APP_URL }} style={styles.webview} originWhitelist={['*']} javaScriptEnabled domStorageEnabled sharedCookiesEnabled thirdPartyCookiesEnabled allowsBackForwardNavigationGestures setSupportMultipleWindows={false} onNavigationStateChange={state => setCanGoBack(state.canGoBack)} onError={() => setFailed(true)} onShouldStartLoadWithRequest={request => { if (request.url.startsWith('http')) return true; Linking.openURL(request.url); return false; }} /></SafeAreaView>;
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#f9fcfa' }, webview: { flex: 1, backgroundColor: '#f9fcfa' }, errorCard: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, backgroundColor: '#f9fcfa' }, logo: { width: 72, height: 72, borderRadius: 22, backgroundColor: '#0b8074', alignItems: 'center', justifyContent: 'center', marginBottom: 22 }, logoText: { color: '#fff', fontSize: 36, fontWeight: '800' }, title: { color: '#163b3b', fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 8 }, subtitle: { color: '#78908c', fontSize: 13, textAlign: 'center', lineHeight: 22, marginBottom: 22 }, button: { backgroundColor: '#0b8074', paddingHorizontal: 24, paddingVertical: 13, borderRadius: 13 }, buttonText: { color: '#fff', fontSize: 13, fontWeight: '700' } });