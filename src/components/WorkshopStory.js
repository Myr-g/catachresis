"use client";

import { useState } from "react";
import Link from "next/link";

export default function WorkshopStoryPanels()
{
    const [workshopStory, setWorkshopStory] = useState({
        title: "AWA - Paradise Lost?",
        content: "Cold.\n\nThe feeling of the ground pressed flush against her cheek was the first thing that came to mind when she woke up.\n\nOh... It must have snapped.\n\nOr at least, that was what she thought until she opened her eyes.\n\nLooking around, she found herself in an unfamiliar city block. Trees growing through buildings, greenery forcing its way through cracked streets, all under an empty gray sky.\n\nSlowly, she began wandering through the city, gathering her thoughts.\n\nThis isn't XXX at all. So... then I must be...\n\nDead.\n\nThere was no doubt in her mind. She looked back at herself from the glass of a broken window. She reached towards her neck, feeling the raw skin, accented by faint bruising. She pulled her hand away quickly, feeling a sharp sting the moment she touched it.\n\nShe started walking again as the pain began to fade, trying to make sense of where she was. If she was dead, then it had to be the afterlife, right? But it seemed a bit too run down to be heaven... is this what purgatory was like?",
        authorsNote: "General feedback appreciated.",
        tags: {
            genre: ["Satire", "Slice-of-life"],
            contentWarning: ["Suicide / Suicidal Ideation"],
            storyType: ["Chapter"]
        }
    });
    

    return(
        <>
            <div className="workshop-story-header">
                <Link href="/community/writing_workshop" className="back-button">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                        <path d="M0 0h24v24H0z" fill="none" />
                        <path fill="currentColor" d="M16.62 2.99a1.25 1.25 0 0 0-1.77 0L6.54 11.3a.996.996 0 0 0 0 1.41l8.31 8.31c.49.49 1.28.49 1.77 0s.49-1.28 0-1.77L9.38 12l7.25-7.25c.48-.48.48-1.28-.01-1.76" />
                    </svg>
                </Link>

                <h2 className="workshop-story-title">{workshopStory.title}</h2>
            </div>

            <div className="workshop-story-tags">
                {Object.values(workshopStory.tags).flat().map((tag) => (
                    <span key={tag} className="workshop-story-tag">{tag}</span>
                ))}
            </div>
            <div className="authors-note">{workshopStory.authorsNote}</div>
            <div className="workshop-story-content">{workshopStory.content}</div>
        </>
    );
}