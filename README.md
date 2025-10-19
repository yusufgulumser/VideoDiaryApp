# Video Kırpma Uygulaması

React Native ve Expo kullanılarak geliştirilmiş 5 saniyelik video kırpma uygulaması.

## Özellikler

- Galeriden video seçme
- Videodan 5 saniyelik segment kırpma
- Video metadata yönetimi (isim, açıklama)
- Kırpılmış videoları listeleme ve görüntüleme
- Video düzenleme ve silme

## Kullanılan Teknolojiler

- **Expo SDK 54** - React Native framework
- **Expo Router** - Dosya tabanlı navigasyon
- **Zustand** - Hafif state management
- **AsyncStorage** - Lokal veri saklama
- **Tanstack Query** - Asenkron state yönetimi
- **expo-trim-video** - Native video kırpma modülü
- **Expo Video** - Video oynatma
- **NativeWind** - Tailwind CSS desteği
- **Zod** - Schema validation
- **React Native Slider** - Video segment seçimi

## Kurulum

```bash
npm install
```

## Çalıştırma

**ÖNEMLİ:** Uygulama native modüller içerdiği için Expo Go ile çalışmaz. Development build gereklidir.

### Development Build

Android için:
```bash
eas build --platform android --profile development
```

Build tamamlandığında APK'yı cihaza yükleyin.

### Development Server

```bash
npx expo start --dev-client --clear
```

Cihazda yüklü development client uygulamasını açın ve QR kodu tarayın.

## Uygulama Yapısı

### Ana Sayfa
- Kırpılmış videoların listesi
- Yeni video ekleme butonu
- Video detaylarına erişim

### Video Kırpma Süreci
1. **Video Seçimi**: Galeriden video seçilir
2. **Segment Seçimi**: Slider ile 5 saniyelik bölüm belirlenir
3. **Metadata Girişi**: Video ismi ve açıklama eklenir

### Video Detay
- Video oynatma
- Metadata görüntüleme
- Düzenleme ve silme işlemleri

## Proje Dizin Yapısı

```
sevenapps/
├── app/                    # Expo Router sayfaları
│   ├── _layout.js         # Root layout
│   ├── index.js           # Ana sayfa
│   ├── [id].js            # Video detay sayfası
│   └── edit/[id].js       # Video düzenleme sayfası
├── components/            # React bileşenleri
│   ├── CropModal.js      # 3 adımlı kırpma modal
│   ├── VideoSelector.js  # Video seçme bileşeni
│   ├── VideoCropper.js   # Segment seçme bileşeni
│   ├── MetadataForm.js   # Form bileşeni
│   ├── VideoPlayerComponent.js
│   ├── videoTrimmer.js   # Video kırpma fonksiyonları
│   └── videoSchema.js    # Zod validation şemaları
└── store/
    └── videoStore.js     # Zustand store

```


