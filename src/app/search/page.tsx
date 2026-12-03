'use client'
import { usePathname, useSearchParams } from "next/navigation";
import  { useRouter } from "next/router";
export default function SearchPage(){
    const pathName = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    return(
        <div>
            PathName:{pathName}
            <button className="border p-4 rounded "
            onClick={() => router.push('/')}>
                Home
            </button>

             <button className="border p-4 rounded "
            onClick={() => router.forward()}>
                Another page
            </button>

             <button className="border p-4 rounded "
            onClick={() => router.back()}>
                Back from previous page
            </button>

            Search Params : {searchParams.get('category')}
        </div>
    )
}