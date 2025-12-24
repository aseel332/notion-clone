'use server'

import { adminDb } from "@/firebase-admin";
import liveblocks from "@/lib/liveblocks";
import { auth } from "@clerk/nextjs/server"


export async function createNewDocumnet() {
  auth.protect();

  const { sessionClaims } = await auth();

  const docCollectioRef = adminDb.collection("documnets");
  const docRef = await docCollectioRef.add({
    title: "New Doc",
  })

  await adminDb.collection('users').doc(sessionClaims?.email!).collection('rooms').doc(docRef.id).set({
    userId: sessionClaims?.email!,
    role: "owner",
    createdAt: new Date(),
    roomId: docRef.id,
  })

  return {docId: docRef.id};
  
}

export async function deleteDocument(roomId:string) {
  auth.protect();

  console.log("Delete Document");

  try{
    await adminDb.collection("documnets").doc(roomId).delete();

    const query =  await adminDb.collectionGroup("rooms").where("roomId", "==", roomId).get();
    
    const batch = adminDb.batch();

    // Delete the room reference for every user that is in the room
    query.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });

    await batch.commit();

    await liveblocks.deleteRoom(roomId);

    return {success: true};

  }catch(error){
    console.error(error);
    return {success: false};
  }
}

export async function inviteUserToDocument(roomId:string, email:string) {
  auth.protect();


  try{
    await adminDb
      .collection("users")
      .doc(email)
      .collection("rooms")
      .doc(roomId)
      .set({
        userId: email,
        role: "editor",
        createdAt: new Date(),
        roomId,
      });

    return {success: true}
  }catch(error){
    console.error(error);
    return{success: false}
  }
}

export async function removeUserFromDocument(roomId:string, email: string) {
  auth.protect();

  try{
    await adminDb
    .collection("users")
    .doc(email)
    .collection("rooms")
    .doc(roomId)
    .delete();

    return {success: true};
  }catch(e){
    console.error(e);
    return{success: false};
  }
}