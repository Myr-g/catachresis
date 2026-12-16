"use client";

import { useState, useEffect } from "react";
import FilterTags from "./FilterTags";

export default function WorkshopStoryList()
{
    const [showPostStoryForm, setShowPostStoryForm] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [stories, setStories] = useState([]);

    return (
        <>
            <div className="post-story">
                <div className="post-story-card" onClick={() => setShowPostStoryForm(!showPostStoryForm)}>
                    <h2>Share a Story</h2>
                    <p>Post writing anonymously for community feedback.</p>

                    <div className={showPostStoryForm ? "post-story-form expanded" : "post-story-form"}>
                        <label>Title</label>
                        <input type="text" className="post-story-title" maxLength="64" onClick={(e) => e.stopPropagation()}/>

                        <label>Story</label>
                        <textarea className="post-story-content" maxLength="10000" placeholder="Paste your story here..." onClick={(e) => e.stopPropagation()}></textarea>

                        <label>Tags</label>
                        <div className="post-story-tags" onClick={(e) => e.stopPropagation()}>
                            <FilterTags/>
                        </div>

                        <label>Author's Note (Optional)</label>
                        <textarea className="post-story-authors-note" placeholder="Mention anything you'd like reviewers to focus on..." onClick={(e) => e.stopPropagation()}></textarea>
                    
                        <div className="post-story-footer">
                            <div className="post-story-notice">Stories are posted anonymously & automatically removed after 7 days</div>
                            <div className="actions">
                                <button>Cancel</button>
                                <button>Post Story</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="filters">
                <button className="filter-toggle" onClick={(e) => { e.stopPropagation(); setShowFilters(!showFilters)}}>{showFilters ? "Hide Filters" : "Show Filters"}</button>
                <div className={showFilters ? "filter-panel expanded" : "filter-panel"}>
                    <FilterTags/>
                </div>
            </div>

            <div className="workshop-stories"></div>
        </>
    );
}