export const seedUsers = [
  { id: "u-1001", name: "Azizbek Karimov", email: "azizbek@mail.uz", role: "Admin", status: "Faol", joined: "2026-10-12" },
  { id: "u-1002", name: "Madina Rasulova", email: "madina@mail.uz", role: "Moderator", status: "Faol", joined: "2026-10-18" },
  { id: "u-1003", name: "Javohir Aliyev", email: "javohir@mail.uz", role: "User", status: "Faol", joined: "2026-11-02" },
  { id: "u-1004", name: "Sevara Usmonova", email: "sevara@mail.uz", role: "User", status: "Kutilmoqda", joined: "2026-11-10" },
  { id: "u-1005", name: "Diyorbek Sobirov", email: "diyor@mail.uz", role: "User", status: "Faol", joined: "2026-11-19" }
];

export const seedPosts = [
  {
    id: "post-1",
    author: "Web Development Wizard",
    handle: "@webwizard",
    avatar: "WW",
    time: "2 soat oldin",
    text: "Bugun yangi loyiha ustida ishlayapmiz. React va zamonaviy API integratsiyasi bilan ajoyib tajriba yaratish mumkin! 🚀",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=85",
    youtubeUrl: "",
    likes: 42,
    comments: ["Ajoyib ish!", "Davom eting 🔥"],
    liked: false
  },
  {
    id: "post-2",
    author: "Madina Rasulova",
    handle: "@madina.dev",
    avatar: "MR",
    time: "Kecha",
    text: "O'rganish hech qachon to'xtamaydi. Bugungi kichik qadam ertangi katta natija! ✨",
    image: "",
    youtubeUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    likes: 28,
    comments: ["Motivatsiya uchun rahmat!"],
    liked: false
  }
];

export const seedCourses = [
  { id: "c-1", title: "React.js: noldan professional darajagacha", category: "Frontend", level: "Boshlang'ich", lessons: 24, duration: "12 soat", instructor: "Azizbek Karimov", rating: 4.9, enrolled: 1240, progress: 35, color: "violet", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=900&q=85", description: "Komponentlar, hooks, routing va real loyihalar orqali React asoslarini o'rganing." },
  { id: "c-2", title: "UI/UX Design va Figma", category: "Design", level: "O'rta", lessons: 18, duration: "8 soat", instructor: "Madina Rasulova", rating: 4.8, enrolled: 890, progress: 0, color: "orange", image: "https://images.unsplash.com/photo-1586716398745-4d8e8e3b6a4f?w=900&q=85", description: "Foydalanuvchi tajribasi, wireframe, prototip va dizayn tizimlarini yarating." },
  { id: "c-3", title: "JavaScript Advanced", category: "Frontend", level: "Yuqori", lessons: 32, duration: "16 soat", instructor: "Javohir Aliyev", rating: 4.9, enrolled: 2100, progress: 68, color: "yellow", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=85", description: "Asinxron dasturlash, closure, event loop va samarali JavaScript." },
  { id: "c-4", title: "Node.js va REST API", category: "Backend", level: "O'rta", lessons: 28, duration: "14 soat", instructor: "Diyorbek Sobirov", rating: 4.7, enrolled: 760, progress: 0, color: "green", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=85", description: "Server, REST API, autentifikatsiya va ma'lumotlar bazasi bilan ishlash." }
];

