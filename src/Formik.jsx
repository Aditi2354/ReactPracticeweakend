import {useFormik} from 'formik';
import Yupvalidation from '../Yup';
export default function Basicform(){
    const formik = useFormik({
        initialValues:{
            password :"",
            email:""
        },
        validationSchema: Yupvalidation(),
        onSubmit :values=>{
       console.log(values)
        }
    })

    return(
        <div>
            <form onSubmit={formik.handleSubmit}>
             <input
                type='email'
                id='email'
                value ={formik.values.email}
                onChange={formik.handleChange}
                name='email'
                placeholder='write your email'
             />
             <input
                type='password'
                id ='password'
                name='password'
                value={formik.values.password}
                onChange={formik.handleChange}
             />
             <button type='submit'>submit</button>

             {formik.errors.email && <p>{formik.errors.email}</p>}
            {formik.errors.password && <p>{formik.errors.password}</p>}
            </form>
        </div>
    )
}