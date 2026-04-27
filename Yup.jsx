import * as Yup from 'yup';

export default function Yupvalidation(){
    const schema= Yup.object({
        email:Yup.string()
        .email('invalid email format')
        .required('email is required'),

        password: Yup.string()
        .min(5,'password must be at least 5 characters')
        .required('password is required')
    })
    return schema;
}
