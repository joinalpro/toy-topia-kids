import { useEffect, useState } from "react";
import { AuthContext } from "../hooks/useAuth";
import { auth } from "../firebase/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoding] = useState(true);

  const createUser = (email, password) => {
    setLoding(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const signInUser = (email, password) => {
    setLoding(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  const signInGoogle = () => {
    setLoding(true);
    return signInWithPopup(auth, provider);
  };

  const updateUserProfile = (name, profile) => {
    setLoding(true);
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: profile,
    });
  };

  const verificationEmail = () => {
    setLoding(true);
    return sendEmailVerification(auth.currentUser);
  };
  const forgotPassword = (email) => {
    setLoding(true);
    return sendPasswordResetEmail(auth, email);
  };
  const logOutUser = () => {
    setLoding(true);
    return signOut(auth);
  };
  const authInfo = {
    user,
    loading,
    signInUser,
    createUser,
    logOutUser,
    signInGoogle,
    forgotPassword,
    updateUserProfile,
    verificationEmail,
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("currentUser ---->", currentUser)
      setUser(currentUser);
      setLoding(false);
    });
    return () => unsubscribe();
  }, []);
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
