import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Settings2 } from 'lucide-react';

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setInDex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=100`)
    setUserData(response.data)
  }

  useEffect(function () {
    getData()
  },[index])


  let printUserData = <h3 className='text-gray-400  text-xs  absolute top-1/2 left-1/2  font-bold  -translate-x-1/2  -translate-y-1/2'> Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx}>
        <a href={elem.url} target='_black'>
          <div className='h-40 w-44 bg-white  overflow-hidden rounded-xl' >
            <img className='  h-full w-full object-cover ' src={elem.download_url} alt='' />
          </div>
          <h2 className='font-bold  text-gl'>{elem.author}</h2>
        </a>
      </div>

    })
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      <div className='flex flex-wrap  h-[82%] gap-4  p-2 '>
        {printUserData}
      </div>
      <div className='flex justify-center items-center gap-6 p-4'>
        <button
          className=''
          onClick={() => {
            if (index > 1) {
              setInDex(index - 1)
              setUserData([])
              
            }
          }}
        >
          </button>
        <button
          className=''
          onClick={() => {
            if (index > 1) {
              setInDex(index + 1)
              setUserData([])
              
            }


          }}>
          </button>


      </div>
    </div>
  )
}

export default App
