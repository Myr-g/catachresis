"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const CONTRIBUTION_INFO_DATA = {
    template: {
        guidelines: "Templates should establish a narrative setup or tension, using placeholders that are interchangeable to ensure a wide variety of different combinations for a single template.\n\n" +
        "Placeholders should not have 'a', 'an', or 'the' before them, as that would disrupt the general flow of the template and lowers reusability. Instead, they should go inside the word bank itself.\n\n" +
        "Templates should not expect highly-specific outputs for a word bank, and should generally work with most entries and across any genre.\n\n" +
        "Word Banks: character, character_adj, secondary_character, object, location, event, strange_event, message, goal, condition, consequence",
        example: "{character_adj} {character} realizes {condition}, and must decide whether or not to {goal}.",
        placeholder: "Write a reusable template using placeholders..."
    },
    word_bank: {
        guidelines: "General word banks should work across multiple genres and avoid any overly-specific details. They should be compatible with any template and encourage many different variations for any singular template.\n\n" +
        "Entries should be relatively short to ensure prompts read naturally.\n\n" +
        "Word Banks: character, character_adj, secondary_character, object, location, event, strange_event, message, goal, condition, consequence",
        example: "character: detective, poet, athlete\n" +
        "object: scratched music box, faded diary\n" +
        "location: narrow alley, quiet river",
        placeholder: "Add short, versatile entries for a new or existing word bank..."
    },
    genre_bank: {
        guidelines: "Genre-specific word banks should be compatible with any template, while also reinforcing the tone and/or atmosphere of a given genre without making prompts too repetitive or predictable.\n\n" +
        "Add: expands on the general word banks, enhancing variability by providing entries that are more specific to a given genre.\n\n" +
        "Override: replaces the general word banks that do not suit the given genre well, providing a different tone or atmosphere compared to the corresponding general word bank.\n\n" +
        "Word Banks: character, character_adj, secondary_character, object, location, event, strange_event, message, goal, condition, consequence",
        example: "Genre: Horror\n\n" +
        "Add:\n" +
        "location: abandoned church, empty parking garage\n" +
        "object: antique doll, rusted key\n\n" +
        "Override:\n" +
        "strange event: lights start flickering in constant rhythm",
        placeholder: "Add genre‑specific entries that enhance tone and atmosphere for a new or existing word bank..."
    },
    challenge_rule: {
        guidelines:"Challenge prompts provide an alternative structure for prompts, giving only elements of the story and a challenge rule.\n\n" +
        "Challenge rules should be made with the intention of getting writers a bit out of their usual comfort zones to enhance their writing by providing specific narrative styles, tropes, or other constraints.\n\n" +
        "Challenge prompts are intentionally more restrictive than standard prompts.",
        example: "write in first person\n" +
        "leave the ending open to interpretation\n" +
        "do not name any characters",
        placeholder: "Write a challenge rule that introduces a creative constraint for writers..."
    }
};

export default function PromptSubmissionForms()
{
    const [showSimplePromptForm, setShowSimplePromptForm] = useState(false);
    const [showGeneratorContributionForm, setShowGeneratorContributionForm] = useState(false);

    const [contributionType, setContributionType] = useState("template");
    const contributionInfo = CONTRIBUTION_INFO_DATA[contributionType];

    const [showContributionGuidelines, setShowContributionGuidelines] = useState(false);
    const [showContributionExample, setShowContributionExample] = useState(false);
    
    return (
        <div className="prompt-submissions">
            <section className="pc-header">
                <div>
                    <Link href="/community" className="back-button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M16.62 2.99a1.25 1.25 0 0 0-1.77 0L6.54 11.3a.996.996 0 0 0 0 1.41l8.31 8.31c.49.49 1.28.49 1.77 0s.49-1.28 0-1.77L9.38 12l7.25-7.25c.48-.48.48-1.28-.01-1.76" />
                        </svg>
                    </Link>
                    <h1>Prompt Submissions</h1>
                </div>
                        
                <p>This is where you can submit new writing prompts or contribute building blocks for the prompt generator. Simple Prompts are quick ideas anyone can use right away, while Generator Contributions expand the variety, tone, and structure of the prompt generator itself.</p>
            </section>
    
            <div className="pc-card" onClick={() => setShowSimplePromptForm(!showSimplePromptForm)}>
                <h2>Simple Prompt</h2>
                <p>Submit standalone prompts, challenge ideas, or short scenarios.</p>
    
                <div className={showSimplePromptForm ? "simple-prompt-form expanded" : "simple-prompt-form"}>
                    <label>Submission</label>
                    <textarea maxLength="500" placeholder="Write a prompt, challenge idea, or scenario..." onClick={(e) => e.stopPropagation()}></textarea>
    
                    <div className="actions">
                        <button onClick={(e) => { e.stopPropagation();}}>Submit</button>
                    </div>
                </div>
            </div>
    
            <div className="pc-card" onClick={() => setShowGeneratorContributionForm(!showGeneratorContributionForm)}>
                <h2>Generator Contribution</h2>
                <p>Contribute templates, word banks, genre additions, or challenge rules.</p>
    
                <div className={showGeneratorContributionForm ? "generator-contribution-form expanded" : "generator-contribution-form"}>
                    <label>Contribution Type</label>
                    <select defaultValue="template" onChange={(e) => setContributionType(e.target.value)} onClick={(e) => e.stopPropagation()}>
                        <option value="template">Template</option>
                        <option value="word_bank">Word Bank</option>
                        <option value="genre_bank">Genre Bank</option>
                        <option value="challenge_rule">Challenge Rule</option>
                    </select>
    
                    <div className="contribution-info">
                        <label className="contribution-info-toggle" onClick={(e) => { e.stopPropagation(); setShowContributionGuidelines(!showContributionGuidelines); }}>
                            <span>Guidelines</span>
                            <div className={showContributionGuidelines ? "expanded" : ""}></div>
                        </label>
                        <p className={showContributionGuidelines ? "contribution-guidelines expanded" : "contribution-guidelines"}>{contributionInfo.guidelines}</p>
    
                        <label className="contribution-info-toggle" onClick={(e) => { e.stopPropagation(); setShowContributionExample(!showContributionExample); }}>
                            <span>Example</span>
                            <div className={showContributionExample ? "expanded" : ""}></div>
                        </label>
                        <p className={showContributionExample ? "contribution-example expanded" : "contribution-example"}>{contributionInfo.example}</p>
                    </div>
    
                    <label>Submission</label>
                    <textarea maxLength="1000" placeholder={contributionInfo.placeholder} onClick={(e) => e.stopPropagation()}></textarea>
    
                    <label>Additional Notes</label>
                    <textarea placeholder="Optional notes or explanation..." onClick={(e) => e.stopPropagation()}></textarea>
    
                    <div className="actions">
                        <button onClick={(e) => { e.stopPropagation();}}>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    );
}