import { useRef, useState } from "react";
import Headers from "./Headers";
import { AiOutlineClose } from "react-icons/ai";


const Login = () => {
   
    
   const email=useRef(null);
   const password=useRef(null);
   const name=useRef(null);
   const [isSignIn,setIsSignIn]=useState(true);
   const [isAvalaible,setIsAvalaible]=useState(false);
   const [errMessage,setErrMessage]=useState(null);
   const [errMessage1,setErrMessage1]=useState(null);
 



   function resPass(arg)
   {
    setIsAvalaible(arg);


   }

   function handleSubmit(e)
   {
     e.preventDefault();
      
     const isEmail=/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim.test(email.current.value);
     const isPassword=/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/gim.test(password.current.value);
     
     if(!isEmail)
     {
        setErrMessage('provide valid email input');
     }
      else{
        setErrMessage(null);
      }
      if(!isPassword)
     {
       setErrMessage1('password should start with upercase and lowercase with special char and numeric')
     }else{
       setErrMessage1(null)
     }


    
    
     
    
      

   }
   function handleSignUp()
   {
      setIsSignIn(!isSignIn);
   }
   

   function handleDisplay(e)
   {
      e.preventDefault();

      setIsAvalaible(false);
   }

  return (
    <div>
        <Headers loginFrm={resPass}/>
       
        <div>
             
            
        
            <img src="https://assets.nflxext.com/ffe/siteui/vlv3/b9448d14-5983-4ffc-a4d6-e22223108466/web/IN-en-20260302-TRIFECTA-perspective_1ef91182-c674-4632-9bec-d185993ab154_large.jpg"
             alt="Login-logo"
           
            />
        </div>
       
         
       
      <div className={isAvalaible?" -mt-150   bg-black opacity-80 h-110 w-95 mx-105 ":"hidden"}>
       
      <form className="px-5 py-3" >
         <div className="-mt-3.5  mb-4  pt-2  " onClick={handleDisplay}><AiOutlineClose className="cursor-pointer size-5  text-gray-400  ml-83  "/></div>
        <h4 className="text-white text-lg font-bold ml-5 pb-2">{isSignIn?"Sign in":"Sign Up"}</h4>
       
      <input type="email" className="h-10 w-60 bg-gray-300 mb-4 mt-3 ml-10 outline-none placeholder:pl-3" placeholder="Email or phone number" name='email' ref={email}/>
       <p className="text-red-600 text-sm  ml-12 -mt-1">{errMessage}</p>
      
      {
        !isSignIn &&(
          <input type="text" className="h-10 w-60 bg-gray-300 mb-4 mt-3 ml-10 outline-none placeholder:pl-3" placeholder="Full name" name='name' ref={name}/>
          
        )
      }
      
      

      
      <input type="password" className="h-10 w-60 bg-gray-300 mb-2 mt-2 ml-10 outline-none placeholder:pl-3"  placeholder="password" name="password" ref={password}/>
      <p className="text-red-600 text-sm  ml-12 -mt-1">{errMessage1}</p>

      <br/>
      <button className="bg-red-500 text-white h-10 w-60 ml-10 rounded-md -mt-3 cursor-pointer" onClick={handleSubmit}>{isSignIn?"Sign in":"Sign up"}</button>
      <div className="flex justify-evenly align-baseline pt-2">
        <div className="-ml-3">
       <input type="checkbox" className="size-3 cursor-pointer  bg-gray-500"/>
       <span className="text-white text-sm cursor-pointer"> Remember me</span>
       </div>
       <span className="text-white text-sm cursor-pointer">need help?</span>
      </div>


       

      </form>



      <div className="ml-16 -mt-3">
        <h4 className="text-gray-400 text-md">{isSignIn?"new to netflix?":"Do you have account?"} <span className="text-white text-sm cursor-pointer" onClick={handleSignUp}>{isSignIn?"Sign up now":"Sign In"}</span></h4>
      </div>

      </div>
       
       
      
    </div>
  )
}

export default Login;