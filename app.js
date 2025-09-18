// app.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('publisherForm');
    const messageDiv = document.getElementById('message');
    const publishersList = document.getElementById('publishersList');
    
    // Reference to the publishers collection
    const publishersRef = db.collection('publishers');
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const lastname = document.getElementById('lastname').value.trim();
        const group = document.getElementById('group').value;
        
        // Validate group is an integer
        if (!Number.isInteger(Number(group)) || group.includes('.')) {
            showMessage('Group must be an integer value', 'error');
            return;
        }
        
        // Add to Firestore
        publishersRef.add({
            name: name,
            lastname: lastname,
            group: parseInt(group),
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        })
        .then(() => {
            showMessage('Publisher added successfully!', 'success');
            form.reset();
        })
        .catch((error) => {
            console.error('Error adding document: ', error);
            showMessage('Error adding publisher: ' + error.message, 'error');
        });
    });
    
    // Display publishers in real-time
    publishersRef.orderBy('createdAt', 'desc').onSnapshot((snapshot) => {
        if (snapshot.empty) {
            publishersList.innerHTML = '<p class="loading">No publishers found</p>';
            return;
        }
        
        let html = `
            <table class="publisher-table">
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Group</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        snapshot.forEach((doc) => {
            const publisher = doc.data();
            html += `
                <tr>
                    <td>${publisher.name}</td>
                    <td>${publisher.lastname}</td>
                    <td>${publisher.group}</td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
        publishersList.innerHTML = html;
    }, (error) => {
        console.error('Error getting documents: ', error);
        publishersList.innerHTML = '<p class="loading">Error loading publishers</p>';
    });
    
    // Helper function to show messages
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = `message ${type}`;
        
        // Clear message after 3 seconds
        setTimeout(() => {
            messageDiv.textContent = '';
            messageDiv.className = 'message';
        }, 3000);
    }
    

// Initialize Firebase (make sure you have this setup elsewhere in your app)
// import { initializeApp } from 'firebase/app';
// const firebaseConfig = {...};
// const app = initializeApp(firebaseConfig);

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
  
});