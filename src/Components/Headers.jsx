

const Headers = ({loginFrm}) => {

   function handleClick(e)
   {
     e.preventDefault();

     loginFrm(true);
   }


  return (
    <div className="absolute h-15 w-35 my-7 mx-25 bg-graident-to-b  from-black ">
        <img src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-02-12/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
       alt="logo" />
      <div className="-mt-10.5 mx-200">
       <button className="bg-red-500 h-9 w-20 rounded-md cursor-pointer text-white p-1" onClick={handleClick}>Login</button>
       </div>
    </div>
  )
}

export default Headers