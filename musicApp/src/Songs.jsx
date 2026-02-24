import React, { useEffect, useRef, useState } from 'react'

const Songs = () => {
       let [songdata,setSongdata]=useState([])
      let [currentsong,setCurrentsong]= useState(null)
      let audioref=useRef()
      let [isplaying,setIsplaying]=useState(false)
      
      
    useEffect(()=>{
       let promise1= fetch(" https://itunes.apple.com/search?term=telugu&limit=15.")
       promise1.then((response)=>{
        let promise2= response.json()
        promise2.then((actualdata)=>{
            // console.log(actualdata);  //{2 properties}
           let {results}=actualdata
        //    console.log(results);//[]
               setSongdata(results)
        })
        promise2.catch((error)=>{
            console.log("Something went wrong",error);
        })

       })
       promise1.catch((error)=>{console.log("Error occured",error);})

    },[])


   let handleClick=(e)=>{
           setCurrentsong(e)
   }

   let handleMusic=()=>{
         if(isplaying){
            audioref.current.pause()
         }
         else{
            audioref.current.play()
         }
         setIsplaying(!isplaying)
   }

   let goback=()=>{
       setCurrentsong(null)
   }
  return (
    <div>
           <div  style={{marginTop:"15px"}}>
            {/* if song is not selected */}
            {!currentsong && (<div style={{display:"flex",gap:"24px",flexWrap:"wrap",justifyContent:"center"}} >
                {songdata.map((sobject)=>{
                    // console.log(sobject);
                    let{artworkUrl100,artistName}=sobject
                    // console.log(artworkUrl100);
                    // console.log(artistName);
                    return(
                        <div onClick={()=>{handleClick(sobject)}} style={{border:"1px solid grey",textAlign:"center",width:"150px",height:"160px",fontSize:"12px",}}>
                            <img src={artworkUrl100} alt="image" />
                            <p>Artist Name: <b>{artistName}</b></p>
                        </div>
                    )

                })}
            </div> )}


             {/* if song is there display that particular song */}
             <div>
                {currentsong && ( <div>
                      <img src={currentsong.artworkUrl100} alt="" />
                      <p>Artist Name: <b>{currentsong.artistName}</b> </p>
                      <audio ref={audioref} src={currentsong.previewUrl}></audio>
                      <button onClick={handleMusic}>
                             {isplaying ? "pause" :"play"}
                      </button>


                      <button onClick={goback}>Go back</button>

                </div> )}
             </div>



           </div>
    </div>
  )
}

export default Songs