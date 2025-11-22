import { useEffect, useState } from "react";
import { getProtected } from "../api/authApi";

export default function ProtectedPage() {
  const [data, setData] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;
    getProtected(token)
      .then((res) => setData(res.msg))
      .catch((err) => setData("Unauthorized"));
  }, [token]);

  return <div>{data}</div>;
}
