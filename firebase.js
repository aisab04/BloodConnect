// Import the functions you need from the SDKs you need
import firebase from "firebase/compat/app";
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAacG6tXFJFaQQ3Blvyg_pD7cHn4GZXX7A",
  authDomain: "fir-auth-20721.firebaseapp.com",
  projectId: "fir-auth-20721",
  storageBucket: "fir-auth-20721.appspot.com",
  messagingSenderId: "317360974721",
  appId: "1:317360974721:web:53d29f50fc23e78a751680"
};


if(!firebase.apps.length){
    firebase.initializeApp(firebaseConfig);
}

export {firebase};