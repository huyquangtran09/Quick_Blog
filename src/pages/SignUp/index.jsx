import React, { useState } from "react";
import AuthForm from "../../components/AuthForm";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const handleSignUp = () => {
    if (!email || !password || !username) {
      alert("Please fill in all fields");
      return;
    }
  };

  return (
    <div>
      <AuthForm
        title="Sign Up"
        handleSignUp={handleSignUp}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        username={username}
        setUsername={setUsername}
      />
    </div>
  );
}

export default SignUp;
