import React, { useContext, useState } from 'react';
import { IoLocationOutline } from "react-icons/io5";
import TheameNav from './Components/TheameNav';
import { ThemeAppContext } from './context/ThemeContext';
import { useForm } from "react-hook-form"
import axios from 'axios';
import WeatherCard from './Components/WeatherCard';
const App = () => {
  const {theme}=useContext(ThemeAppContext)
   const [show,setShow]=useState(null)
   const [loading,setLoading]=useState(false)
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {

    setLoading(true)
     axios.post('http://localhost:3000/api/weather',data)
     .then((data)=>{
      console.log(data.data)
       setLoading(false)
      setShow(data.data)
     }).catch(error=>{
      console.log(error.message);
      alert(error.message)
      setLoading(false)
     })
  }

  return (
    <div className=''>
    <TheameNav></TheameNav>
   <div className='min-h-screen my-5'>
     <h2 className='text-center text-3xl font-semibold py-4'>Weather Portal</h2>

      <form onSubmit={handleSubmit(onSubmit)} className=' flex items-center justify-center gap-3'>

       <input type="text" {...register("location", { required: true })} placeholder="Your Destination" className={`input input-neutral ${theme==='dark'&& ' bg-white text-black'}`} />
         <div>
          <button className={`btn  ${theme==='light'?'btn-neutral':'btn-primary'} hover:scale-110  transition duration-300`}><IoLocationOutline /></button>
         </div>
      </form>
      <WeatherCard show={show} loading={loading}></WeatherCard>
   </div>

    </div>
  );
};

export default App;