'use client'

import { useSearchParams } from "next/navigation"



export function Params(){

    const searchParams=useSearchParams()

    console.log(searchParams,'s')

   function updateSorting(sortOrder: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', sortOrder)
    params.set('sortd', sortOrder)
    window.history.pushState(null, '', `?${params.toString()}`)
  }
    return(
        <div>
            <button onClick={() => updateSorting('asc')}>Sort Ascending</button>
             <button onClick={() => updateSorting('desc')}>Sort Descending</button>
        </div>
    )
}