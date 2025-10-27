// app/offlineSync.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import * as FileSystem from 'expo-file-system';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebaseConfig';

const QUEUE_KEY = 'ocorrencias_queue';

export async function getQueue() {
  const data = await AsyncStorage.getItem(QUEUE_KEY);
  return data ? JSON.parse(data) : [];
}

export async function setQueue(queue) {
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export async function queueOperation(ocorrencia) {
  const queue = await getQueue();
  queue.push(ocorrencia);
  await setQueue(queue);
}

export async function processQueue() {
  const state = await NetInfo.fetch();
  if (!state.isConnected) return;

  const queue = await getQueue();
  const processed = [];

  for (const oc of queue) {
    try {
      const doc = { ...oc };

      // Se tiver imagem local, faz upload
      if (doc.imageUri) {
        const response = await fetch(doc.imageUri);
        const blob = await response.blob();
        const refFile = ref(storage, `ocorrencias/${Date.now()}.jpg`);
        await uploadBytes(refFile, blob);
        doc.imageUrl = await getDownloadURL(refFile);
        delete doc.imageUri;
      }

      await addDoc(collection(db, 'ocorrencias'), doc);
      processed.push(oc);
    } catch (err) {
      console.log('Erro ao sincronizar:', err);
    }
  }

  // remove os processados
  const remaining = queue.filter(q => !processed.includes(q));
  await setQueue(remaining);
}

export function startAutoSync() {
  NetInfo.addEventListener(state => {
    if (state.isConnected) processQueue();
  });
}

//offline sync