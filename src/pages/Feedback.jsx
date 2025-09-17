import { useSearchParams } from "react-router-dom"

export const Feedback = () =>{
    const [searchParams]=useSearchParams();
    const name = searchParams.get("name");

    return(
        <section className="feedback-page">
            <div className="feedback-container">
                <h2 className="feedback-heading">
                    Thank You for sharing your feedback with us!
                </h2>
                <p className="feedback-message">
                    Your response has been recorded.
                </p>
                {name && <p className="feedback-username">We appreciate your time, {name}</p>}
            </div>
        </section>
    )
}