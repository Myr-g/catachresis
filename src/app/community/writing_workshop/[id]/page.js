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

            </div>
        </div>
    );
}