import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, setDoc, doc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';
import { initialUniversities } from './src/data/universityData';
import { newsItems as initialNews } from './src/data/newsData';
import { mentorsData as initialMentors } from './src/data/mentorsData';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function seed() {
  console.log('Seeding universities...');
  for (const uni of initialUniversities) {
    await setDoc(doc(db, 'universities', uni.id.toString()), uni);
  }

  console.log('Seeding news...');
  for (const news of initialNews) {
    await setDoc(doc(db, 'news', news.id.toString()), news);
  }

  console.log('Seeding mentors...');
  for (const mentor of initialMentors) {
    await setDoc(doc(db, 'mentors', mentor.id.toString()), mentor);
  }

  console.log('Seeding admin user...');
  const adminUser = {
    name: 'Admin User',
    email: 'admin@admissiondunia.com',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff',
    joinedDate: new Date().toISOString().split('T')[0]
  };
  // Note: This won't create the Auth user, only the Firestore profile.
  // The user will need to sign up or I can use Firebase Admin SDK if I had a server.
  // But for now, this profile will be linked if they sign up with this email.
  await setDoc(doc(db, 'users', 'admin_placeholder'), adminUser);

  console.log('Seeding complete!');
}

seed().catch(console.error);
