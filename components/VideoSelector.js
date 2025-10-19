import { View, Text, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';

export default function VideoSelector({ onSelect }) {
  const [isSelecting, setIsSelecting] = useState(false);
  
  const selectVideo = async () => {
    console.log('video seçiliyor...');
    setIsSelecting(true);
    
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!perm.granted) {
      Alert.alert('İzin gerekli', 'Galeri erişimi için izin vermelisin');
      setIsSelecting(false);
      return;
    }

    console.log('İzin verildi, galeri açılıyor');

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: false,
      quality: 1,
    });

    console.log('Sonuç:', result);

    if (!result.canceled) {
      console.log('Video seçildi:', result.assets[0].uri);
      onSelect(result.assets[0]);
    } else {
      console.log('İptal edildi');
    }
    
    setIsSelecting(false);
  };

  return (
    <View className="flex-1 items-center justify-center p-4">
      <View className="bg-blue-50 w-32 h-32 rounded-full items-center justify-center mb-6">
        <Text className="text-6xl">🎥</Text>
      </View>
      
      <Text className="text-2xl font-bold mb-2">Video Seç</Text>
      <Text className="text-gray-500 text-center mb-8">
        Galerinizden bir video seçip kırpmaya başla
      </Text>

      <TouchableOpacity
        onPress={selectVideo}
        className="bg-blue-500 py-4 px-8 rounded-lg"
        disabled={isSelecting}
      >
        <Text className="text-white font-bold text-lg">
          {isSelecting ? 'Açılıyor...' : 'Galeriyi Aç'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
