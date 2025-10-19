import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import { useVideoStore } from '../store/videoStore';
import { useRouter } from 'expo-router';
import CropModal from '../components/CropModal';

export default function Home() {
  const router = useRouter();
  const store = useVideoStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('Ana sayfa yuklendi');
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    console.log('Videolar yukleniyor...');
    setLoading(true);
    await store.loadVideos();
    setLoading(false);
    console.log('Yukleme tamamlandi, video sayisi:', store.videos.length);
  };

  const renderVideo = ({ item }) => {
    const dur = item.duration ? `${item.duration.toFixed(0)}s` : 'Video';
    
    return (
      <TouchableOpacity
        onPress={() => {
          console.log('Video tiklandi:', item.id);
          router.push(`/${item.id}`);
        }}
        className="bg-white p-4 mb-3 rounded-lg shadow-sm border border-gray-100"
        activeOpacity={0.7}
      >
        <View className="flex-row items-center">
          <View className="w-20 h-20 bg-blue-100 rounded-lg mr-4 items-center justify-center">
            <Text className="text-4xl">🎬</Text>
          </View>
          
          <View className="flex-1">
            <Text className="text-lg font-bold mb-1 text-gray-900">{item.name}</Text>
            <Text className="text-gray-600 text-sm mb-2" numberOfLines={2}>
              {item.description || 'Açıklama yok'}
            </Text>
            
            <View className="flex-row items-center">
              <Text className="text-gray-400 text-xs">
                {new Date(item.createdAt).toLocaleDateString('tr-TR')}
              </Text>
              <View className="bg-blue-100 px-2 py-1 rounded ml-3">
                <Text className="text-blue-600 text-xs font-bold">
                  ⏱️ {dur}
                </Text>
              </View>
            </View>
          </View>
          
          <Text className="text-gray-400 text-xl ml-2">›</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View className="flex-1 bg-gray-50">
      <View className="p-4 flex-1">
        <TouchableOpacity
          onPress={() => {
            console.log('Yeni video butonu basildi');
            setModalVisible(true);
          }}
          className="bg-blue-500 p-5 rounded-xl mb-4 shadow-sm"
          activeOpacity={0.8}
        >
          <Text className="text-white text-center font-bold text-lg">
            🎥 Yeni Video Ekle
          </Text>
        </TouchableOpacity>

        {store.videos.length === 0 ? (
          <View className="items-center justify-center mt-20 px-8">
            <Text className="text-6xl mb-4">📹</Text>
            <Text className="text-gray-700 text-xl font-bold mb-2">Henüz video yok</Text>
            <Text className="text-gray-400 text-center">
              Yukarıdaki butona tıklayarak ilk 5 saniyelik video klibini oluştur
            </Text>
          </View>
        ) : (
          <View className="flex-1">
            <Text className="text-gray-600 font-semibold mb-3">
              Videolarım ({store.videos.length})
            </Text>
            <FlatList
              data={store.videos}
              renderItem={renderVideo}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}
      </View>

      <CropModal 
        visible={modalVisible} 
        onClose={() => {
          console.log('Modal kapandi');
          setModalVisible(false);
          loadInitialData();
        }} 
      />
    </View>
  );
}
