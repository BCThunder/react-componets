import { useState, useEffect } from "react"
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs"
import "./styles.css";

function ImageSlider({ url, limit = 5, page = 1 }) {
    const [images, setImages] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [errorMessage, setErrorMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchImages = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${url}?page=${page}&limit=${limit}`);
            const data = await response.json();

            if (data) {
                setImages(data);
                setLoading(false);
            }

        } catch (e) {
            setLoading(false)
            setErrorMessage(e.message);
        }
    }

    useEffect(() => {
        if (url !== "") fetchImages(url)
    }, [url])

    const handlePrevious = () => {
        setCurrentSlide(currentSlide === 0 ? images.length - 1 : currentSlide - 1)
    }

    const handleNext = () => {
        setCurrentSlide(currentSlide === images.length - 1 ? 0 : currentSlide + 1)
    }

    if (loading) {
        return <div>Loading...</div>
    }

    if (errorMessage !== null) {
        return <div>{errorMessage}</div>
    }

    return (
        <div
            className="container"
        >
            <BsArrowLeftCircleFill
                className="arrow arrow-left"
                onClick={handlePrevious}
            />
            {images && images.length ?
                images.map((imageItem, index) => (
                    <img
                        key={imageItem.id}
                        alt={imageItem.download_url}
                        src={imageItem.download_url}
                        className={currentSlide === index ? "current-image" : "current-image hide-image"}
                    />
                ))
                : null}
            <BsArrowRightCircleFill
                className="arrow arrow-right"
                onClick={handleNext}
            />
            <span className="circle-indicators">
                {images && images.length ?
                    images.map((_, index) => (
                        <button
                            key={index}
                            className={currentSlide === index ? "current-indicator" : "current-indicator inactive-indicator"}
                            onClick={() => setCurrentSlide(index)}
                        >
                        </button>
                    )) : null}
            </span>
        </div>
    )
}

export default ImageSlider