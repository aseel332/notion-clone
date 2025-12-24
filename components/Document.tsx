"use client";



import { FormEvent, startTransition, useEffect, useState, useTransition } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { updateDoc, doc } from "firebase/firestore";
import { db } from "@/firebase";
import { useDocumentData } from "react-firebase-hooks/firestore";
import Editor from "./Editor";
import useOwner from "@/lib/useOwner";
import DeleteDocument from "./DeleteDocument";
import InviteUser from "./InviteUser";
import ManageUsers from "./ManageUsers";
import Avatar from "./Avatar";


const Document = ({id} : { id: string }) => {
  const [data, loading, error] = useDocumentData(doc(db, "documnets", id));
  const isOwner = useOwner();
  const [input, setInput] = useState("");
  const [isUpdating, setIsUpdating] = useTransition();
  
  useEffect(() => {
      if(data){
        setInput(data.title);
      }
    }, [data])

  const updateTitle = (e : FormEvent) => {
    e.preventDefault();

    

    if(input.trim()){
      startTransition(async () => {
        await updateDoc(doc(db, "documnets", id), {
          title: input,
        })
      })
    }
  }
  return (
    <div className="flex-1 h-full bg-white p-5">
    <div className="flex max-w-6xl mx-auto justify-between pb-5">
    
        <form className=" flex-1 flex  space-x-2">
          <Input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button disabled={isUpdating} onClick={updateTitle}>
            {isUpdating? "Updating" : "Update"}
          </Button>

               {isOwner && (
          <>
            <InviteUser />
            <DeleteDocument />
          </>
        )}
        </form>
      </div>
    
      <div className="flex max-w-6xl mx-auto justify-between items-center mb-5">
        <ManageUsers />

        <Avatar />
      </div>

      <hr className="pb-10" />

      <Editor />      
    </div>
    
  )
}

export default Document