import React, { useState } from 'react'
import { FiUploadCloud } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import api from '../utils/axios'

const Navbar = ({label})=>{
    const navigate = useNavigate
    return(
       <nav className=''>
            <div className= ''>
                <div onClick={()=>navigate("/dashboard")}>
                    <span>InterViewPrep</span>
                    <span>{label}</span>
                </div>
            </div>
       </nav> 
    )

}

function Scorer({user,setUser}) {
    const [file , setFile] = useState(null);
    const [loading,setLoading] = useState(false);

    const uploadResume = async ()=>{
        if(!file) alert("please select pdf");
        try{
            setLoading(true)
            const formData = new FormData()
            formData.append("resume" , file)

            const response = await api.post("/api/resume/upload" ,formData);
            console.log(response.data)
            setLoading(false);

        }catch(error){
           console.log(error);
           alert("Upload failed" )
        }
    }


  return (
    //UPLOAD SECTION
    <div className=''>
      <Navbar label="Resume Scorer" />

      <section>
        <motion.div classname=''>
            <div className=''>
                <p className=''>Step 1 to 2</p>
                <div className=''></div>
                <div className=''></div>
                <h2>Upload Your Resume</h2>
                <p>We will score it and tell you actionable feedback </p>
                </div>

                <label className=''>
                    <FiUploadCloud className='' />
                    <p className=''> {file ? file.name : "Click or drag PDF here"} </p>
                    <p className=''> PDF Only . Max 10MB </p>  

                    <input type="file"
                    accept='.pdf'
                    className='hidden'
                    onChange={(e)=>setFile(e.target.files(0))} />                  
                     </label>
                     <motion.button disabled={!file || loading}
                     onClick={uploadResume}
                       className="">    
                          {loading? "Analyzing your Resume" : "Analyzed Resume"}
                     </motion.button>
            
                </motion.div>


      </section>


    </div>
  )
}

export default Scorer
