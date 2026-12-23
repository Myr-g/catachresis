import "@/app/css/workshop-story.css";
import WorkshopStoryPanels from "@/components/WorkshopStory";

export default function WorkshopStory()
{
    return (
        <div className="workshop-story">
            <div className="story-panel">
                <WorkshopStoryPanels/>
            </div>

            <div className="review-panel">
                <div className="review-panel-header">
                    <div className="review-panel-header-top">
                        <h2>Feedback</h2>
                        <button className="download-feedback" hidden>Download All</button>
                    </div>

                    <p className="review-notice">Keep feedback constructive & respectful.</p>
                </div>

                <div className="review-comments"></div>

                <div className="review-form">
                    <textarea className="review-input" maxlength="2000" placeholder="Enter your feedback here..."></textarea>
                    <div className="review-actions">
                        <button className="review-submit">Post</button>
                    </div>
                </div>
            </div>
        </div>
    );
}