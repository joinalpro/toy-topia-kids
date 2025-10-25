import axios from "axios"
import { useEffect, useState } from "react"

const useToys = () => {
  const [loading, setLoading] = useState(true)
  const [toys, setToys] = useState([])
  const [err, setErr] = useState("")
  useEffect(() =>{
    setLoading(true)
    loadToys()
  },[])
  const loadToys = async () => {
    try {
     const {data} = await axios("/toys.json")
     setToys(data)
    } catch (error) {
        setErr(error)
    }finally{
        setLoading(false)
    }
  }
  return (
    [toys, loading, err]
  )
}

export default useToys