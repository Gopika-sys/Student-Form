

import "./../Styles/forms.css";
import { useForm } from "react-hook-form";
import { useParams, useOutletContext } from "react-router-dom";
const Registration = () => {
  const { regId } = useParams();   
  const { data } = useOutletContext(); 

    const{
        register,
        handleSubmit,
        formState: {errors},
    }= useForm(
        {defaultValues:{
            name: "Amit Sharma",
            age: 21,
            email: "amit.sharma@example.com",
            password: "amit123",
            collegeName: "Delhi University"
        },
    });

    const onSubmithandler = (fdata)=>{
        fdata.id=Date.now();
        console.log(fdata);
        alert("data added successfully")
    };
    return (
        <div>
      <h1>Student Registration Details</h1>

        <div className="forms">
            <h1>Form for adding Registration Form Page</h1>
            <form onSubmit={handleSubmit(onSubmithandler)}>
                <label>Name</label>
                <input 
                {...register("name",{required:"Name is required please enter",
                    minLength:{value:4, message: "not more than that"},})}
                    type="text"></input>
                    {errors.name && <p>{errors.name.message}</p>}
                <label>Age</label>
                <input {...register("age",)}type="text"></input>
                <label>Email</label>
                <input {...register("email",)}type="text"></input>
                <label>CollegeName</label>
                <input {...register("collegeName",)}type="text"></input>
                
                <button type="submit">Submit</button>
            </form>
        </div>
        </div>
    );
};
export default Registration;



