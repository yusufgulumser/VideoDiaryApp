import { z } from 'zod';

export const videoMetadataSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'İsim boş olamaz')
    .min(3, 'En az 3 karakter olmalı') 
    .max(100, 'Çok uzun isim'),
  
  description: z
    .string()
    .trim()
    .max(500, 'Açıklama çok uzun!')
    .optional()
    .default(''),
});

// veya oto 5 saniye zorunlulugu uyguluycam
export const cropDataSchema = z.object({
  startTime: z
    .number()
    .min(0, 'Başlangıç negatif olamaz')
    .finite('geçerli bir sayı gir'),
  
  endTime: z
    .number()
    .min(0, 'Bitiş negatif olamaz')
    .finite('sayı olmalı'),
  
  duration: z
    .number()
    .finite('geçerli süre değil'),
}).refine(
  (data) => data.endTime > data.startTime,
  'Bitiş başlangıçtan büyük olmalı'
);

export const completeVideoSchema = z.object({
  uri: z.string().min(1, 'Video URI gerekli'),
  name: z.string().trim().min(1, 'isim lazım'),
  description: z.string().trim(),
  startTime: z.number().min(0),
  endTime: z.number().min(0),
  duration: z.number(),
  originalUri: z.string().optional(),
});

export const editVideoSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Lütfen boş alanları doldurunuz')
    .min(3, 'minimum 3 karakter')
    .max(100, 'Maksimum 100 karakter olabilir'),
  
  description: z
    .string()
    .trim()
    .max(500, 'Açıklama max 500 karakter'),
});
