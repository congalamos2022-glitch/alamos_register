// firebase-publishers.js
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';

// Your Firebase configuration - make sure to replace with your actual config
const firebaseConfig = {
    apiKey: "AIzaSyAUGuu0TguI_TF6KvgBkKx49HTk5yOCMw4",
    authDomain: "registroservicio-80517.firebaseapp.com",
    projectId: "registroservicio-80517",
    storageBucket: "registroservicio-80517.firebasestorage.app",
    messagingSenderId: "680461904632",
    appId: "1:680461904632:web:ff95f9bbf8044da16d290d"
};

// Initialize Firebase (you might already have this elsewhere)
import { initializeApp } from 'firebase/app';
const app = initializeApp(firebaseConfig);

async function getPublishersInGroup8() {
  try {
    const db = getFirestore();
    const publishersRef = collection(db, 'publishers');
    
    // Query for publishers in group 8
    const q = query(publishersRef, where('group', '==', 8));
    
    const querySnapshot = await getDocs(q);
    const publishers = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      publishers.push({
        id: doc.id,
        name: data.name,
        lastname: data.lastname,
        fullName: `${data.name} ${data.lastname}`
      });
    });
    
    // Sort alphabetically by lastname
    publishers.sort((a, b) => a.lastname.localeCompare(b.lastname));
    
    return publishers;
    
  } catch (error) {
    console.error('Error fetching publishers:', error);
    throw error;
  }
}

// Function to populate dropdown menu
export async function populatePublisherDropdown(dropdownElementId) {
  try {
    const publishers = await getPublishersInGroup8();
    const dropdown = document.getElementById(dropdownElementId);
    
    if (!dropdown) {
      console.error('Dropdown element not found:', dropdownElementId);
      return;
    }
    
    // Clear existing options
    dropdown.innerHTML = '';
    
    // Add default option
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select a publisher';
    dropdown.appendChild(defaultOption);
    
    // Add publisher options
    publishers.forEach(publisher => {
      const option = document.createElement('option');
      option.value = publisher.id;
      option.textContent = publisher.fullName;
      option.setAttribute('data-name', publisher.name);
      option.setAttribute('data-lastname', publisher.lastname);
      dropdown.appendChild(option);
    });
    
  } catch (error) {
    console.error('Error populating dropdown:', error);
  }
}

// Alternative: If you want to export multiple functions
export { getPublishersInGroup8 };