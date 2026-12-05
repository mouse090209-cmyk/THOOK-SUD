import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const [tab, setTab] = useState('home');
  const [search, setSearch] = useState('');

  const shops = [
    { name: 'Korawan', price: 'Shopee Affiliate', detail: 'ร้านของเรา - สินค้าหลากหลาย' },
    { name: 'เมาส์_ขายทุกอย่าง', price: 'TikTok Shop', detail: 'กางเกง 159 / ครีมหมักผม 103.34 / พาวเวอร์แบงค์ 208' },
    { name: 'Proton VPN', price: 'VPN', detail: 'ปลอดภัย เร็ว' },
    { name: 'S20 บ้านเดี่ยว', price: '8.9 ล้าน', detail: 'สวนดอก-นิมมาน 3 นอน 2 น้ำ' },
    { name: 'ทาวน์เฮาส์', price: '549,000', detail: '1 นอน 2 น้ำ' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>฿ ถูกสุด</Text>
        <Text style={styles.sub}>THOOK SUD - ซื้อที่ไหนถูกสุด รู้เลย</Text>
        <TextInput
          style={styles.search}
          placeholder="ค้นหาของถูกสุด..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView>
        {tab === 'home' && (
          <View style={{ padding: 16 }}>
            <Text style={styles.title}>ถูกสุด วันนี้</Text>
            <View style={styles.banner}>
              <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>ลดสูงสุด 50% + ส่งฟรี 0 บาท</Text>
              <Text style={{ color: 'white' }}>กดดูร้านค้าได้เลย</Text>
            </View>
            {shops.map((s, i) => (
              <View key={i} style={styles.card}>
                <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{s.name}</Text>
                <Text style={{ color: '#FF5722', fontWeight: 'bold' }}>{s.price}</Text>
                <Text>{s.detail}</Text>
                <TouchableOpacity style={styles.btn}>
                  <Text style={{ color: 'white', textAlign: 'center' }}>ไปร้านค้า</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
        {tab === 'account' && (
          <View style={{ padding: 16 }}>
            <Text style={styles.title}>บัญชีของฉัน</Text>
            <Text>แต้มคงเหลือ: 0 แต้ม = 0.00 บาท</Text>
            <Text>1 แต้ม = 0.25 บาท ใช้สูงสุด 25%</Text>
            <Text style={{ marginTop: 16, fontWeight: 'bold' }}>ข้อกำหนด / กฎหมายห้ามขาย</Text>
            <Text>ห้ามขาย: ปืน ยาเสพติด บุหรี่ไฟฟ้า ของปลอม สื่อลามก เอกสารปลอม การพนัน</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.nav}>
        <TouchableOpacity onPress={() => setTab('home')}><Text style={{ fontWeight: 'bold' }}>หน้าแรก</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setTab('home')}><Text>ร้านค้า</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setTab('account')}><Text>บัญชี</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF8F0' },
  header: { backgroundColor: '#FF6B35', padding: 16, paddingTop: 50 },
  logo: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  sub: { color: 'white', marginBottom: 10 },
  search: { backgroundColor: 'white', borderRadius: 20, padding: 10 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  banner: { backgroundColor: '#FF4081', padding: 16, borderRadius: 12, marginBottom: 12 },
  card: { backgroundColor: 'white', padding: 14, borderRadius: 12, marginBottom: 10 },
  btn: { backgroundColor: '#FF6B35', padding: 10, borderRadius: 20, marginTop: 8 },
  nav: { flexDirection: 'row', justifyContent: 'space-around', padding: 14, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#EEE' },
});