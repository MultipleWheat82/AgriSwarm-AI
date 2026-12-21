import { useEffect, useState } from "react";
import { checkBackend } from "./services/api";

function App() {
    const [status, setStatus] = useState("Connecting...");

    useEffect(() => {
        checkBackend()
            .then((data) => {
                setStatus(data.status);
            })
            .catch(() => {
                setStatus("Connection failed");
            });
    }, []);

    return (
        <div>
            <h1>AgriSwarm-AI</h1>
            <h2>Backend Connection</h2>
            <p>Status: {status}</p>
        </div>
    );
}

export default App;