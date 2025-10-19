import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVideoStore } from '../../store/videoStore';
import { useState, useEffect } from 'react';
import { editVideoSchema } from '../../components/videoSchema';

export default function EditVideo() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const videoStore = useVideoStore();
  
  console.log('Edit sayfasi acildi, video ID:', id);
  
  const vid = videoStore.videos.find(v => v.id === id);
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    console.log('useEffect calisti');
    if (vid) {
      console.log('Video bulundu, form doldurluyor:', vid.name);
      setName(vid.name);
      setDescription(vid.description || '');
    }
  }, [vid]);

  if (!vid) {
    console.log('Video bulunamadi!');
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-500">Video bulunamadı</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-4 bg-blue-500 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-bold">Geri</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const validateInputs = () => {
    console.log('Form valide ediliyor...');
    try {
      editVideoSchema.parse({
        name: name,
        description: description,
      });
      
      console.log('Validation basarili');
      setErrors({});
      return true;
    } catch (error) {
      console.log('Validation hatasi:', error);
      if (error.errors) {
        const validationErrs = {};
        error.errors.forEach((err) => {
          validationErrs[err.path[0]] = err.message;
        });
        setErrors(validationErrs);
      }
      return false;
    }
  };

  const handleSave = async () => {
    console.log('Kaydet basildi');
    
    if (!validateInputs()) {
      Alert.alert('Hata', 'Lütfen formu düzgün doldur');
      return;
    }

    setIsSaving(true);
    console.log('Güncelleniyor...');

    try {
      await videoStore.updateVideo(id, {
        name: name.trim(),
        description: description.trim(),
      });

      console.log('Guncelleme basarili!');
      
      Alert.alert('Başarılı', 'Video güncellendi!', [
        { text: 'Tamam', onPress: () => {
          console.log('Geri donuluyor...');
          router.back();
        }}
      ]);
    } catch (err) {
      console.error('Guncelleme hatasi:', err);
      Alert.alert('Hata', 'Bir şeyler ters gitti');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4">
        <Text className="text-xl font-bold mb-6">Video Düzenle</Text>

        <View className="mb-4">
          <Text className="text-gray-600 mb-2 font-semibold">
            İsim <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            value={name}
            onChangeText={(text) => {
              console.log('Isim degisti:', text);
              setName(text);
              if (errors.name) {
                setErrors({ ...errors, name: undefined });
              }
            }}
            placeholder="Video ismi..."
            placeholderTextColor="#9CA3AF"
            className={`bg-gray-100 p-4 rounded-lg ${
              errors.name ? 'border-2 border-red-500' : ''
            }`}
            editable={!isSaving}
          />
          {errors.name && (
            <Text className="text-red-500 text-sm mt-1">{errors.name}</Text>
          )}
        </View>

        <View className="mb-6">
          <Text className="text-gray-600 mb-2 font-semibold">Açıklama</Text>
          <TextInput
            value={description}
            onChangeText={(text) => {
              setDescription(text);
              if (errors.description) {
                setErrors({ ...errors, description: undefined });
              }
            }}
            placeholder="Açıklama yaz..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={6}
            className={`bg-gray-100 p-4 rounded-lg h-40 ${
              errors.description ? 'border-2 border-red-500' : ''
            }`}
            textAlignVertical="top"
            editable={!isSaving}
          />
          {errors.description && (
            <Text className="text-red-500 text-sm mt-1">{errors.description}</Text>
          )}
        </View>

        <View className="flex-row gap-3">
          <TouchableOpacity
            onPress={() => {
              console.log('Iptal edildi');
              router.back();
            }}
            className="flex-1 bg-gray-200 py-4 rounded-lg"
            disabled={isSaving}
          >
            <Text className="text-center font-bold text-gray-700 text-lg">
              İptal
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSave}
            className={`flex-1 py-4 rounded-lg ${
              isSaving ? 'bg-blue-300' : 'bg-blue-500'
            }`}
            disabled={isSaving}
          >
            <Text className="text-center font-bold text-white text-lg">
              {isSaving ? 'Kaydediliyor...' : 'Kaydet'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
