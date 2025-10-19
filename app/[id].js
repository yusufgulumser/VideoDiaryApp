import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVideoStore } from '../store/videoStore';
import VideoPlayerComponent from '../components/VideoPlayerComponent';

export default function VideoDetail() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const store = useVideoStore();
  
  console.log('Video detay acildi, ID:', params.id);
  
  const video = store.videos.find(v => v.id === params.id);

  if (!video) {
    console.log('Video bulunamadi!');
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-500 text-lg">Video bulunamadı</Text>
        <TouchableOpacity
          onPress={() => {
            console.log('Geri gidiliyor...');
            router.back();
          }}
          className="mt-4 bg-blue-500 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-bold">Geri Dön</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleDelete = () => {
    console.log('Silme butonu basildi');
    
    Alert.alert(
      'Video Sil',
      'Emin misin?',
      [
        { 
          text: 'İptal', 
          style: 'cancel',
          onPress: () => console.log('Silme iptal edildi')
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            console.log('Video siliniyor:', params.id);
            try {
              await store.deleteVideo(params.id);
              console.log('Silindi, geri donuluyor');
              router.back();
            } catch (err) {
              console.error('Silme hatasi:', err);
              Alert.alert('Hata', 'Video silinemedi');
            }
          },
        },
      ]
    );
  };

  const hasCropData = video.startTime !== undefined && video.endTime !== undefined;

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="bg-black" style={{ height: 350 }}>
        <VideoPlayerComponent
          uri={video.uri}
          loop={true}
          showControls={true}
          style={{ width: '100%', height: '100%' }}
        />
      </View>

      <View className="p-4">
        <View className="flex-row justify-between items-start mb-4">
          <View className="flex-1">
            <Text className="text-2xl font-bold mb-2">{video.name}</Text>
            <Text className="text-gray-400 text-sm">
              {new Date(video.createdAt).toLocaleDateString('tr-TR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </Text>
          </View>
        </View>

        <View className="bg-gray-50 p-4 rounded-lg mb-4">
          <Text className="text-gray-600 font-semibold mb-2">Açıklama</Text>
          <Text className="text-gray-700">{video.description || 'Açıklama yok'}</Text>
        </View>

        {hasCropData && (
          <View className="bg-blue-50 p-4 rounded-lg mb-4 border border-blue-200">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-blue-900 font-bold text-lg">📹 Kırpılmış Video</Text>
              <View className="bg-blue-500 px-3 py-1 rounded-full">
                <Text className="text-white font-bold text-lg">
                  {video.duration?.toFixed(1)}s
                </Text>
              </View>
            </View>
            <View className="bg-white p-3 rounded-lg">
              <Text className="text-gray-600 text-sm mb-1">Orijinal videodan:</Text>
              <Text className="text-gray-900 font-medium">
                {video.startTime?.toFixed(1)}s - {video.endTime?.toFixed(1)}s arası
              </Text>
              <Text className="text-blue-600 text-xs mt-2">
                Sadece 5 saniyelik kısım gösteriliyor
              </Text>
            </View>
          </View>
        )}

        <View className="gap-3">
          <TouchableOpacity
            onPress={() => {
              console.log('Duzenle butonuna basildi');
              router.push(`/edit/${params.id}`);
            }}
            className="bg-blue-500 py-4 rounded-lg"
          >
            <Text className="text-white text-center font-bold text-lg">
              ✏️ Düzenle
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleDelete}
            className="bg-red-500 py-4 rounded-lg"
          >
            <Text className="text-white text-center font-bold text-lg">
              🗑️ Videoyu Sil
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
