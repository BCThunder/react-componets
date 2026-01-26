import QRCode from "react-qr-code";
import "./styles.css"
import { useState } from "react";

function QRCodeGenerator() {
    const [qrCode, setQRCode] = useState("")
    const [input, setInput] = useState("")

    const handleGenerateQRCode = () => {
        setQRCode(input);
        setInput("");
    }

    return (
        <div className="qr-code-generator-container">
            <h1>QR Code Generator</h1>
            <div>
                <input
                    onChange={(e) => setInput(e.target.value)}
                    type="text"
                    name="qr-code"
                    value={input}
                    placeholder="Enter your value here"
                />
                <button
                    disabled={input && input.trim() !== "" ? false : true}
                    onClick={handleGenerateQRCode}
                >
                    Generate
                </button>
            </div>
            <div>
                <QRCode
                    id="qr-code-value"
                    value={qrCode}
                    size={400}
                    background-color="white"
                />
            </div>
        </div >
    )
}

export default QRCodeGenerator;