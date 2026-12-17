import { Link } from "react-router";

export default function RegisterPage() {
  return (
    <>
      <h1 style={{ backgroundColor: "Blue" }}>Register Page</h1>
      <Link to="/login">I already have an account</Link>
      <Link to="/">Back to Home</Link>
    </>
  );
}
