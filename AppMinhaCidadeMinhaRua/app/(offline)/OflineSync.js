// app/offlineSync.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebaseConfig';

const QUEUE_KEY = 'ocorrencias_queue';

/**
 * Lê a fila de ocorrências armazenadas localmente
 */
export async function getQueue() {
  try {
    const data = await AsyncStorage.getItem(QUEUE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log('Erro ao ler a fila local:', err);
    return [];
  }
}

/**
 * Salva a fila completa no AsyncStorage
 */
export async function setQueue(queue) {
  try {
    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
  } catch (err) {
    console.log('Erro ao salvar fila local:', err);
  }
}

/**
 * Adiciona uma nova ocorrência à fila local (para uso offline)
 */
export async function queueOperation(ocorrencia) {
  try {
    const queue = await getQueue();

    // Cria um ID local temporário para referência
    const localId = `local_${Date.now()}`;
    const oc = {
      id: localId,
      ...ocorrencia,
      synced: false, // ainda não sincronizado
      createdAt: Date.now(),
    };

    queue.push(oc);
    await setQueue(queue);
    console.log('Ocorrência salva offline com sucesso.');
  } catch (err) {
    console.log('Erro ao salvar offline:', err);
  }
}

/**
 * Processa e envia as ocorrências armazenadas localmente
 */
export async function processQueue() {
  const state = await NetInfo.fetch();
  if (!state.isConnected) {
    console.log('Sem conexão. Sincronização adiada.');
    return;
  }

  const queue = await getQueue();
  if (queue.length === 0) return;

  const processed = [];

  for (const oc of queue) {
    try {
      const doc = { ...oc };

      // Faz upload da imagem, se existir localmente
      if (doc.imageUri && !doc.imageUrl) {
        console.log('Fazendo upload da imagem...');
        const response = await fetch(doc.imageUri);
        const blob = await response.blob();
        const fileRef = ref(storage, `ocorrencias/${Date.now()}.jpg`);
        await uploadBytes(fileRef, blob);
        doc.imageUrl = await getDownloadURL(fileRef);
        delete doc.imageUri;
      }

      // Envia para o Firestore
      await addDoc(collection(db, 'ocorrencias'), {
        ...doc,
        dataEnvio: serverTimestamp(),
      });

      processed.push(oc);
      console.log('Ocorrência sincronizada com sucesso.');
    } catch (err) {
      console.log('Erro ao sincronizar ocorrência:', err);
    }
  }

  // Remove os itens que já foram enviados
  const remaining = queue.filter(q => !processed.includes(q));
  await setQueue(remaining);
}

/**
 * Inicia o monitoramento de conexão e sincroniza automaticamente
 */
export function startAutoSync() {
  NetInfo.addEventListener(state => {
    if (state.isConnected) {
      console.log('Conexão restaurada! Enviando ocorrências pendentes...');
      processQueue();
    }
  });
}
