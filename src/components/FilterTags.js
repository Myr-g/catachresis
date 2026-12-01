"use client";

import { useState } from "react";

const FILTER_TAG_DATA = {
    genre: [
        "Action",
        "Adventure",
        "Comedy",
        "Coming-of-age",
        "Drama",
        "Dystopian",
        "Fairytale",
        "Fantasy",
        "Folklore",
        "Gothic",
        "Historical",
        "Horror",
        "Lovecraftian",
        "Mystery",
        "Nonsense",
        "Paranormal",
        "Philosophical",
        "Romance",
        "Satire",
        "Sci-fi",
        "Slice-of-life",
        "Thriller",
        "Tragicomedy"
    ],
    content_warning: [
        "Abuse",
        "Addiction",
        "Animal Cruelty",
        "Blood",
        "Body-Horror",
        "Bullying",
        "Cannibalism",
        "Child Abuse",
        "Death",
        "Drug Use",
        "Eating Disorders",
        "Gore",
        "Hate Speech / Discrimination",
        "Incest",
        "Kidnapping",
        "Medical Trauma",
        "Mental Illness",
        "NSFW / Sexual Content",
        "Pregnancy / Miscarriage",
        "Self-Harm",
        "Sexual Harassment",
        "Stalking",
        "Suicide / Suicidal Ideation",
        "Torture",
        "Violence",
        "War"
    ],

    story_type: [
        "Chapter",
        "Character Study",
        "Dialogue-Heavy",
        "Monologue",
        "Poem",
        "Scene",
        "Script",
        "Short Story",
        "Vignette",
        "Worldbuilding"
    ]
};

export default function FilterTags()
{
    const [filterTags, setFilterTags] = useState(FILTER_TAG_DATA);
    const [activeFilters, setActiveFilters] = useState([]);

    const toggleFilter = (tag) => {
        if(!activeFilters.includes(tag))
        {
            setActiveFilters(activeFilters => [...activeFilters, tag]);
        }

        else
        {
            setActiveFilters(activeFilters => activeFilters.filter(activeFilter => activeFilter !== tag));
        }
    };

    return (
        <>
            <div className="filter-row">
                <label className="filter-label">Genre</label>
                <div className="filter-tags">
                    {filterTags.genre.map((tag) => (
                        <button key={tag} className={activeFilters.includes(tag) ? "filter-tag active" : "filter-tag"} onClick={() => toggleFilter(tag)}>{tag}</button>
                    ))}
                </div>
            </div>
        
            <div className="filter-row">
                <label className="filter-label">Content Warning</label>
                <div className="filter-tags">
                    {filterTags.content_warning.map((tag) => (
                        <button key={tag} className={activeFilters.includes(tag) ? "filter-tag active" : "filter-tag"} onClick={() => toggleFilter(tag)}>{tag}</button>
                    ))}
                </div>
            </div>

            <div className="filter-row">
                <label className="filter-label">Story Label</label>
                <div className="filter-tags">
                    {filterTags.story_type.map((tag) => (
                        <button key={tag} className={activeFilters.includes(tag) ? "filter-tag active" : "filter-tag"} onClick={() => toggleFilter(tag)}>{tag}</button>
                    ))}
                </div>
            </div>
        </>
    );
}