'use client'
import Link from 'next/link';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import { doc } from "firebase/firestore"
import { db } from '@/firebase';
import { usePathname } from 'next/navigation';

const SidebarOption = ({ href, id} : {
  href: string;
  id:string;
}) => {

  const [data, loading, error] = useDocumentData(doc(db, "documnets", id));
  const pathname = usePathname();

  const isActive = href.includes(pathname) && pathname !== "/";
 
  if (loading) {
  return <p className="text-sm text-gray-400">Loading…</p>;
}

if (error) {
  return <p className="text-sm text-red-500">{error.message}</p>;
}

if (!data) return null;
  return (
    <Link href={href} className={`relative border p-2 rounded-md ${isActive? "bg-gray-300 font-bold border-black" : "border-gray-400"}`}>
        <p className='truncate'>{data.title}</p>

    </Link>
  )
}

export default SidebarOption