import type { Topic } from './types';

export const islamiyetOncesiSiyasiTopic: Topic = {
  id: 'islamiyet-oncesi-siyasi',
  title: 'İslamiyet Öncesi Türk Tarihi (Siyasi)',
  description: 'İlk Türk devletleri ve siyasi tarihlerine dair sorular.',
  category: 'Tarih',
  isVip: false,
  questions: [
    {
      id: 1,
      question: "Bilinen ilk Türk devleti aşağıdakilerden hangisidir?",
      options: ["A) Asya Hun", "B) Göktürk", "C) Uygur", "D) Karahanlı", "E) Selçuklu"],
      correctAnswer: "A) Asya Hun",
      explanation: "Tarihte bilinen ilk teşkilatlı Türk devleti Asya Hun Devleti'dir.",
      isVip: false
    }
  ]
};
