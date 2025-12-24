import { adminDb } from "@/firebase-admin";
import liveblocks from "@/lib/liveblocks";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
  auth.protect(); 

  const { sessionClaims } = await auth();
  const { room } : {room: string} = await req.json();

  const session = liveblocks.prepareSession(sessionClaims?.email!, {
    userInfo: {
      name: sessionClaims?.fullName!,
      email: sessionClaims?.email!,
      avatar: sessionClaims?.image!
    },
  });

  const usersInRooms = await adminDb
  .collectionGroup("rooms")
  .where("userId", "==", sessionClaims?.email)
  .get();
  
  const userInRoom = usersInRooms.docs.find((doc)=> doc.id === room);

  if(userInRoom?.exists){
    session.allow(room, session.FULL_ACCESS);
    const { body, status} = await session.authorize();

    return new Response(body, { status });
  }else{
    return NextResponse.json(
      {message: "You're not it this room"},
      {status: 403}
    )
  }
}