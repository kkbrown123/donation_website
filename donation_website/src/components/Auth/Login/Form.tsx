import { useState } from "react";
import axios from "axios";
import "./Login.css";
import Alert from "../../Alert/Alert";

function Form() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [alertData, setAlertData] = useState<{
    title: string;
    message: string;
    type: "success" | "error" | "warning" | "info";
  } | null>(null);

  const backendBaseUrl = (
    import.meta.env.VITE_BACKEND_URL || "http://localhost:4000"
  ).replace(/\/+$/, "");

  const loginEndpoint = `${backendBaseUrl}/auth/login/`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!username || !password) {
      setAlertData({
        title: "Warning",
        message: "Please enter username and password.",
        type: "warning",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(loginEndpoint, {
        username,
        password,
      });

      if (response.status === 200) {
        setAlertData({
          title: "Success",
          message: "Login successful!",
          type: "success",
        });


      } else {
        setAlertData({
          title: "Error",
          message: "Login failed. Please check your credentials.",
          type: "error",
        });
      }
    } catch (error: unknown) {
      console.log(error);

      const message =
        axios.isAxiosError(error) && error.response?.data?.message
          ? String(error.response.data.message)
          : "Could not reach login server.";

      setAlertData({
        title: "Login Error",
        message: message,
        type: "error",
      });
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

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          name="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "LOGIN"}
        </button>
      </form>
    </>
  );
}

export default Form;