import React, { useRef } from "react";
import { useState } from "react";

export default function RefPage() {
  const inputUsername = useRef<HTMLInputElement>(null);
  const inputPassword = useRef<HTMLInputElement>(null);
  const [username, setUsername] = useState<string>("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    console.log(">>>");
    console.log(inputUsername?.current?.value);
    console.log(inputPassword?.current?.value);

    const username = inputUsername?.current?.value ?? "";
    setUsername(username);
  };

  return (
    <>
      <h1>Welcome, {username}</h1>

      <form onSubmit={handleSubmit}>
        <input
          ref={inputUsername}
          type="text"
          placeholder="username"
          className="input"
        />
        <input
          ref={inputPassword}
          type="text"
          placeholder="password"
          className="input"
        />{" "}
        <button type="submit" className="btn bg-green-500">
          Submit
        </button>
      </form>
    </>
  );
}
