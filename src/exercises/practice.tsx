import { useState,useEffect } from "react";

interface User{
    id: number,
    name: string,
    email : string
}

const UserSearch = () =>{
const[loading,setLoading] = useState(false);
const [error,setError] = useState<string | null>(null)
const [query,setQuery] = useState("")
const [users,setUsers]  = useState<User[]>([])

useEffect(()=>{
const fetchUsers = async() =>{
try{
setLoading(true);
const res = await fetch(`https://jsonplaceholder.typicode.com/users?name_like=${query}`)
const data = await res.json();
}
catch(err){
setError((err as Error).message)
}
finally{
setLoading(false)
}
}
fetchUsers()
},[query])

return(
    <>
    </>
)
}
export default UserSearch;