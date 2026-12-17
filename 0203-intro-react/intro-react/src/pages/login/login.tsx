import { Link } from "react-router";
import style from "./login.module.css";

export default function LoginPage() {
  return (
    <>
      <h1 id={style.third} className={`${style.first} ${style.second}`}>
        Login
      </h1>
      <h2>Username</h2>
      <h3>Password</h3>

      <Link to="/register">I don't have an account</Link>

      <Link to="/">Back to Home</Link>
    </>
  );
}
