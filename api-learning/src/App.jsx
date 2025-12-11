import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([]);
  const [pagenum, setPagenum] = useState(1)

  const getData =async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${pagenum}&limit=10`);


      const data = response.data.map(item => item);
      setUserData(data);

  }

  useEffect(function(){
    getData();
  },[pagenum])

  let printImages = "No Images Available";

  if(userData.length>0){
    printImages = userData.map((datas, index) => {
          
          return <div key={index}>
                <a href={datas.url}>
                  <div className='w-full aspect-square overflow-hidden'> 
                        <img 
                          src={datas.download_url} 
                          alt={`Image ${index + 1}`} 
                          className='w-full h-full object-cover rounded-xl'
                        />
                      </div>

                      <h3  className='font-semibold   bg-black'>{datas.author}</h3>

                </a>
          </div>
          
        })

  }

  return (
    <div className='bg-black h-full p-5 text-white '>
        <div className='grid grid-cols-5  gap-5  '>
          {printImages}
        </div>
        <div className='flex flex-row gap-8 p-2 mt-2 justify-center'>
          <button
          onClick={async()=>{
            await setPagenum(Math.max(1,pagenum-1));
          }}
          className='bg-amber-400 rounded text-black font-semibold text-xl px-4 py-2 cursor-pointer active:scale-95'>Prev</button>
          <h4 className='mt-2 text-xl'>Page {pagenum}</h4>
          <button
                    onClick={async()=>{
            await setPagenum(pagenum+1);
          }}
           className='bg-amber-400 rounded text-black font-semibold text-xl px-4 py-2 cursor-pointer active:scale-95'>Next</button>
        </div>

      </div>
  )
}

export default App