import { useEffect } from 'react'
import Home from './pages/Home'
import getCurrentUser from './feature/getCurrentUser'
import { useDispatch } from 'react-redux'
import { setUsedata } from './redux/userSlice'
import { Toaster } from "react-hot-toast";

const App = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    const getUser = async () => {
      const data = await getCurrentUser()
      dispatch(setUsedata(data))
    }
    getUser()
  }, [])

  return (
    <>
    <Home />
     <Toaster position="top-right" />
    </>
  )
}

export default App 