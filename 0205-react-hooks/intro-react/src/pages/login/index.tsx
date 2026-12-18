import Button from '../../components/Button';
import style from './login.module.css';

export default function LoginPage(){
    return(
        <>
            <h1 id={style.third} className={`${style.first} ${style.second}`}>Login Page</h1>
            <Button text='Signin' backgroundColor='bg-yellow-500' fontSize='text-4xl' />
        </>
    )
}