import { useState } from "react";
import axios from "axios";
import "./Register.css";
import Alert from "../../Alert/Alert";

function FormRegister() {
  const [username, setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [firstName,setFirstName] = useState("");
  const [LastName,setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmedPassword,setConfirmedPassward] = useState("");
    const [alertData, setAlertData] = useState<{
    title: string;
    message: string;
    type: "success" | "error" | "warning" | "info";
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backendBaseUrl = (import.meta.env.VITE_BACKEND_URL || "http://localhost:4000").replace(/\/+$/, "");
  const registerEndpoint = `${backendBaseUrl}/register/`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!username || !password) {
        setAlertData({
          title: "Incomplete information",
          message: "Please enter username and password.",
          type: "warning",
        });

      return;
    }
    if (!email || !firstName || !LastName ||!confirmedPassword){


        setAlertData({
          title: "Incomplete information",
          message: "Please ensure all information is filled",
          type: "warning",
        });
      return;
    }

    setIsSubmitting(true);

    try {

     

      const response = await axios.post(registerEndpoint, {
        username,
        password,
        email,
        firstName,
        LastName,



      });

      if (response.status === 201) {
        const  data = response.data;
        
         setAlertData({
          title: "Register successful!",
          message: data.message,
          type: "success",
        });

        

      } else {

        setAlertData({
          title: "Registeration failed!",
          message:  "Please check your Information " + response.status ,
          type: "error",
        });
    
      }
    } catch (error: unknown) {
      console.log(error)
      const message = axios.isAxiosError(error) && error.response?.data?.message
        ? String(error.response.data.message)
        : "Could not reach login server.";
      alert(`Login error: ${message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {alertData && (
        <Alert
          title={alertData.title}
          message={alertData.message}
          type={alertData.type}
          onClose={() => setAlertData(null)}
        />
      )}
      <form className="form_register" onSubmit={handleSubmit}>
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
     <input
        type="email"
        name="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    <input
        type="text"
        name="firstName"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={LastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

    <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={confirmedPassword}
        onChange={(e) => setConfirmedPassward(e.target.value)}
      />
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Registering..." : "Register"}
      </button>
    </form>
    </>
   
  );
}

export default FormRegister;
