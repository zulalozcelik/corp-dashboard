export type Department = 'Mobile' | 'Design' | 'Fullstack';

export interface Staff {
  id: number;
  name: string;
  department: Department;
  zodiac: string;
  techStack: string[];
}

export const staffList: Staff[] = [
  { id: 1, name: "Berfin İlayda Aydın", department: "Design", zodiac: "Terazi", techStack: [] },
  { id: 2, name: "Yeliz Karasakal", department: "Design", zodiac: "Akrep", techStack: [] },
  { id: 3, name: "Betül Güneç", department: "Mobile", zodiac: "Kova", techStack: [] },
  { id: 4, name: "Beyza Yalvaç", department: "Mobile", zodiac: "Başak", techStack: [] },
  { id: 5, name: "Bilal Barut", department: "Fullstack", zodiac: "Yay", techStack: [] },
  { id: 6, name: "Yuşa Koç", department: "Mobile", zodiac: "Oğlak", techStack: [] },
  { id: 7, name: "Merve Odabaşı", department: "Design", zodiac: "Koç", techStack: [] },
  { id: 8, name: "İrem Yaşak", department: "Mobile", zodiac: "Koç", techStack: [] },
  { id: 9, name: "Doğa Dölekçekiç", department: "Design", zodiac: "Kova", techStack: [] },
  { id: 10, name: "Furkan Urav", department: "Mobile", zodiac: "Kova", techStack: [] },
  { id: 11, name: "Doğukan Özgüryılmaz", department: "Mobile", zodiac: "Başak", techStack: [] },
  { id: 12, name: "Senanur Tural", department: "Design", zodiac: "Başak", techStack: [] },
  { id: 13, name: "Barış Cem Ant", department: "Fullstack", zodiac: "Koç", techStack: [] },
  { id: 14, name: "Eren Sönmez", department: "Fullstack", zodiac: "Aslan", techStack: [] },
  { id: 15, name: "Can Tasar", department: "Fullstack", zodiac: "Yengeç", techStack: [] },
  { id: 16, name: "Furkan Ayan", department: "Mobile", zodiac: "Boğa", techStack: [] },
  { id: 17, name: "İlknur Tulgar", department: "Mobile", zodiac: "Akrep", techStack: [] },
  { id: 18, name: "Anıl Sezgin", department: "Fullstack", zodiac: "Terazi", techStack: [] },
  { id: 19, name: "Muhammet Emre Numanoğlu", department: "Fullstack", zodiac: "Başak", techStack: [] },
  { id: 20, name: "Zülal Özçelik", department: "Fullstack", zodiac: "İkizler", techStack: [] },
  { id: 21, name: "Zeynep Aydınlı", department: "Fullstack", zodiac: "Boğa", techStack: [] },
];