import { useRef, useState } from 'react';

export default function RefPage() {
  const inputUsername = useRef<HTMLInputElement>(null);
  const inputPassword = useRef<HTMLInputElement>(null);
  const [username, setUsername] = useState<string>(''); 
  
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
      event?.preventDefault(); // Untuk menghindari refresh halaman saat form disubmit
      console.log('>>>');
      console.log(inputUsername?.current?.value);
      console.log(inputPassword?.current?.value);
      const username = inputUsername?.current?.value || 'anonymous'; 
      
      setUsername(username)
    };
    
  return (
    <>
      <h1>Welcome, {username}</h1>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputUsername}
          type='text'
          placeholder='username'
          className='input'
        />
        <input
          ref={inputPassword}
          type='password'
          placeholder='password'
          className='input'
        />

        <button type='submit' className='btn bg-green-500'>
          Submit
        </button>
      </form>
    </>
  );
}




// && : kiri truthy, gunakan nilai kanan
// || : kiri falsy, gunakan nilai kanan
// ?? : nullish: kiri null/undefined, gunakan nilai kanan

// 100 && 'defryan' : defryan
// ''  && 1000      : ''
// ''  || 2000      : 2000
// 0   || 'jcwd'    : jcwd
// undefined || 'abc' : abc
// undefined?? 'hello' : hello
// ''?? 'jcwd'         : ''
// null?? undefined     : undefined