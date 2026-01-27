import { useState } from "react";
import Modal from "./modal";


export default function ModalTester() {
    const [showModalPopup, setShowModalPopup] = useState(false);

    const handleToggleModalPopup = () => {
        setShowModalPopup(!showModalPopup);
    }

    const onClose = () => {
        setShowModalPopup(false);
    }

    return (
        <div>
            <button
                onClick={handleToggleModalPopup}
            >
                Open Modal Popup
            </button>
            {
                showModalPopup &&
                <Modal
                    id="1"
                    header={<h2>This is a modal</h2>}
                    body={<div>Body content with a side of content for a body</div>}
                    footer={<h2>Foooooter</h2>}
                    onClose={onClose}
                />
            }
        </div>
    )
}