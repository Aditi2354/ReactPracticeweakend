import { useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup"
import * as Yup from 'yup'

export default function Loginform(){
    const schema = Yup.object({
    email:Yup.string()
    .email('invalid email')
    .required('required email'),

    password: Yup.string()
    .min(5,"password of min 5 digits is required")
    .required('password is required')
    })

    const {
        register,
        handleSubmit,
        formState : { errors }
    } =useForm({
        resolver: yupResolver(schema)
    })

    const onsubmit =(data)=>{
        console.log(data)
    }
    return(
        <>
            <div>
                <h1> Login form </h1>
                <form onSubmit={handleSubmit(onsubmit)}>
                 <input
                    type="email"
                    placeholder="write an email"
                    {...register('email')}
                 />
                 {errors.email && <p>{errors.email.message}</p>}
                 <input
                    type="password"
                    placeholder="write your password"
                    {...register('password')}
                 />
                 {errors.password && <p>{errors.password.message}</p>}
                 <button type="submit">Login</button>
                </form>
                
            </div>
        </>
    )
}