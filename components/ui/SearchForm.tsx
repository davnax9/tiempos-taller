"use client"

import { SearchSchema } from "@/src/schemas"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function SearchForm({type}: {type: string}) {

  const router = useRouter()

  const handleSearchForm = (formData: FormData) => {
    const data = {
        search: formData.get('search')
    }
    const result = SearchSchema.safeParse(data)
    
    if(!result.success){
        result.error.issues.forEach(issue => {
            toast.error(issue.message)
        })
        return
    }

    router.push(`/${type}/search?search=${result.data.search}`)
  }

  return (
    <form action={handleSearchForm} className="flex items-center">
        <Link href={`/${type}`} className="border  border-r-0 p-2 h-10.5 flex items-center justify-center bg-green-800 border-green-800 hover:bg-green-900 text-white transition-colors">
          <ArrowPathIcon className="w-5 h-5" />
        </Link>
        <input type="text" placeholder={`Buscar ${type}`} className="p-2 border border-green-800  border- placeholder-gray-400 w-full" name="search" />
        <input type="submit" value={'Buscar'} className="bg-green-800 hover:bg-green-900 p-2 uppercase text-white cursor-pointer"/>
    </form>
  )
}
