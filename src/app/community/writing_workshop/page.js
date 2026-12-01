import "@/app/css/writing-workshop.css";
import Link from "next/link";
import WorkshopStoryList from "@/components/WorkshopStoryList";

export default function WritingWorkshop()
{
    return (
        <div className="writing-workshop">
            <section className="header">
                <div>
                    <Link href="/community" className="back-button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M16.62 2.99a1.25 1.25 0 0 0-1.77 0L6.54 11.3a.996.996 0 0 0 0 1.41l8.31 8.31c.49.49 1.28.49 1.77 0s.49-1.28 0-1.77L9.38 12l7.25-7.25c.48-.48.48-1.28-.01-1.76" />
                        </svg>
                    </Link>
                    <h1>Writing Workshop</h1>
                </div>
                    
                <p>This is a space where you can share your writing and receive thoughtful, community‑driven feedback. Stories only stay up for a short time, and you can tag them with genre, content warnings, and story type to help readers understand what they’re stepping into. If there’s something specific you’d like feedback on, you can leave a note for reviewers to guide their focus.</p>
                <p>This section relies on the community to keep things kind and constructive, so please be respectful when offering feedback and generous when receiving it.</p>
            </section>

            <WorkshopStoryList/>
        </div>
    );
}