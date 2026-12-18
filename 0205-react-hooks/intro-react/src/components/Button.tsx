interface ButtonProps{
   text: string;  
   backgroundColor: string; 
   width?: string; 
   fontSize: string; 
}

export default function Button(props: ButtonProps) {
  return <button className={`${props?.fontSize} ${props?.backgroundColor}`}>{props?.text}</button>;
}
