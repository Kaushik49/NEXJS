import { Button } from "./Button";

export const SigninComponent = () => {
    function handler (){
        console.log("Sign In");
    }
    return (
        <div className = "h-screen flex justify-center flex-col ">
           <div className ="flex justify-center">
               < a href="#" className = "block max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow "
               >
                   <div>
                       <div className="px-10">
                           <div className="text-3xl font-extrabold">
                               Sign In
                           </div>
                       </div>
                       <div className="pt-2">
                           <LabelledInput label="Username" placeholder="Username" type="text" />
                       </div>
                       <div className="pt-2">
                           <LabelledInput label="Password" placeholder="Password" type="password" />
                       </div>
                       <div className="pt-2">
                           <Button />
                       </div>
                   </div>
               </a>
           </div>
        </div>
     )
   }
   interface LabelledInputType{
       label : string;
       placeholder : string;
       type : string;
   }
   
   function LabelledInput({label, placeholder, type}: LabelledInputType){
       return (
           <div>
               <label>{label}</label>
               <input type={type} placeholder={placeholder} className="w-full p-2 border border-gray-200 rounded" />
           </div>
       )
   }
