import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { useState } from 'react';
import { useVideoStore } from '../store/videoStore';
import { useMutation } from '@tanstack/react-query';
import { trimVideo } from './videoTrimmer';
import { videoMetadataSchema } from './videoSchema';

export default function MetadataForm({ video, cropData, onComplete, onBack }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [errors, setErrors] = useState({});
  const videoStore = useVideoStore();

  const saveMutation = useMutation({
    mutationFn: async () => {
      console.log('VIDEO KAYDEDILIYOR...');
      console.log('Video URI:', video.uri);
      console.log('Crop data:', cropData);
      
      const trimmedUri = await trimVideo(
        video.uri,
        cropData.startTime,
        cropData.endTime
      );
      
      console.log('Kirpilmis URI:', trimmedUri);
      return trimmedUri;
    },
    onSuccess: async (newUri) => {
      console.log('Video kirpildi, store\'a ekleniyor...');
      
      await videoStore.addVideo({
        uri: newUri,
        name: name.trim(),
        description: desc.trim(),
        originalUri: video.uri,
        startTime: cropData.startTime,
        endTime: cropData.endTime,
        duration: cropData.duration,
      });
      
      console.log('Basarili!');
      
      Alert.alert(
        'Başarılı!',
        'Video kaydedildi',
        [{ text: 'Tamam', onPress: onComplete }]
      );
    },
    onError: (err) => {
      console.error('KAYDETME HATASI:', err);
      Alert.alert('Hata', 'Video kaydedilemedi');
    },
  });

  const validateForm = () => {
    try {
      videoMetadataSchema.parse({
        name: name,
        description: desc,
      });
      setErrors({});
      return true;
    } catch (error) {
      console.log('Validation error:', error);
      if (error.errors) {
        const errs = {};
        error.errors.forEach((err) => {
          errs[err.path[0]] = err.message;
        });
        setErrors(errs);
      }
      return false;
    }
  };

  const handleSave = () => {
    console.log('Kaydet basildi, name:', name, 'desc:', desc);
    
    if (!validateForm()) {
      Alert.alert('Hata', 'Lütfen geçerli bir isim gir (en az 3 karakter)');
      return;
    }
    
    saveMutation.mutate();
  };

  return (
    <ScrollView className="flex-1">
      <View className="p-4">
        <View className="mb-6">
          <Text className="text-2xl font-bold mb-2">Video Detayları</Text>
          <Text className="text-gray-500 mb-4">
            Son adım: videoya isim ve açıklama ekle
          </Text>
          
          <View className="mb-4">
            <Text className="text-gray-700 font-semibold mb-2">
              İsim <Text className="text-red-500">*</Text>
            </Text>
            <TextInput
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) {
                  setErrors({ ...errors, name: undefined });
                }
              }}
              placeholder="Video ismi gir..."
              placeholderTextColor="#9CA3AF"
              className={`bg-gray-100 p-4 rounded-lg text-base ${
                errors.name ? 'border-2 border-red-500' : ''
              }`}
              editable={!saveMutation.isPending}
            />
            {errors.name && (
              <Text className="text-red-500 text-sm mt-1">{errors.name}</Text>
            )}
          </View>

          <View className="mb-4">
            <Text className="text-gray-700 font-semibold mb-2">Açıklama</Text>
            <TextInput
              value={desc}
              onChangeText={(text) => {
                setDesc(text);
                if (errors.description) {
                  setErrors({ ...errors, description: undefined });
                }
              }}
              placeholder="Bu video hakkında bir şeyler yaz..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={4}
              className={`bg-gray-100 p-4 rounded-lg h-32 text-base ${
                errors.description ? 'border-2 border-red-500' : ''
              }`}
              textAlignVertical="top"
              editable={!saveMutation.isPending}
            />
            {errors.description && (
              <Text className="text-red-500 text-sm mt-1">{errors.description}</Text>
            )}
          </View>
        </View>

        <View className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200">
          <Text className="text-blue-900 font-bold mb-2">Seçili Bölüm</Text>
          <View className="flex-row justify-between mb-1">
            <Text className="text-gray-600">Başlangıç:</Text>
            <Text className="text-gray-900 font-medium">{cropData.startTime.toFixed(1)}s</Text>
          </View>
          <View className="flex-row justify-between mb-1">
            <Text className="text-gray-600">Bitiş:</Text>
            <Text className="text-gray-900 font-medium">{cropData.endTime.toFixed(1)}s</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-gray-600">Süre:</Text>
            <Text className="text-blue-600 font-bold">{cropData.duration.toFixed(1)} saniye</Text>
          </View>
        </View>

        {saveMutation.isPending && (
          <View className="items-center mb-6 bg-gray-50 p-6 rounded-lg">
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text className="text-gray-600 mt-3 font-medium">Video işleniyor...</Text>
            <Text className="text-gray-400 text-sm mt-1">Biraz zaman alabilir</Text>
          </View>
        )}

        <View className="flex-row gap-3">
          <TouchableOpacity
            onPress={onBack}
            className="flex-1 bg-gray-200 py-4 rounded-lg"
            disabled={saveMutation.isPending}
          >
            <Text className="text-center font-bold text-gray-700 text-base">Geri</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={handleSave}
            className={`flex-1 py-4 rounded-lg ${
              saveMutation.isPending ? 'bg-blue-300' : 'bg-blue-500'
            }`}
            disabled={saveMutation.isPending}
          >
            <Text className="text-center font-bold text-white text-base">
              {saveMutation.isPending ? 'Kaydediliyor...' : 'Kaydet'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
