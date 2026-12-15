import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getFirebaseServices } from "./firebase";

export interface ContactFormData {
  parentName: string;
  childName: string;
  age: number;
  city: string;
  mobileNumber: string;
  email: string;
  message: string;
}

export const submitContactForm = async (data: ContactFormData): Promise<string> => {
  try {
    const { db } = getFirebaseServices();
    const docRef = await addDoc(collection(db, "contacts"), {
      parentName: data.parentName,
      childName: data.childName,
      age: parseInt(data.age.toString()),
      city: data.city,
      mobileNumber: data.mobileNumber,
      email: data.email,
      message: data.message,
      submittedAt: serverTimestamp(),
      status: "new",
    });

    console.log("Contact form submitted with ID:", docRef.id);
    return docRef.id;
  } catch (error: any) {
    console.error("Error submitting contact form:", error);
    throw new Error(error.message || "Failed to submit contact form. Please try again.");
  }
};
