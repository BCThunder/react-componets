import { useState } from "react"
import "./modal.css"

export default function Modal({ id, header, body, footer, onClose }) {

    return (
        <div
            id={id || 'Modal'}
            className="modal"
        >
            <div className="modal-content">
                <div className="header">
                    <span
                        className="close-modal-icon"
                        onClick={onClose}
                    >&times;</span>
                    {header ? header : 'Header'}
                </div>
                <div className="body">
                    {
                        body ? body
                            : <div>
                                <p>Body content</p>
                            </div>
                    }
                </div>
                <div className="footer">
                    {footer ? footer : 'Footer'}
                </div>
            </div>
        </div >
    )
}