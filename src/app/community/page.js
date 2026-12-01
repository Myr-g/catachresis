import Link from "next/link";
import "@/app/css/community.css";

export default function Community() 
{
  return (
    <div className="community">
      <section className="community-header">
        <h1>Community</h1>
        <p>Share writing, receive feedback, and contribute ideas to the prompt system.</p>
      </section>

      <div className="community-cards">
        <Link href="/community/writing_workshop" className="community-card">
          <h2>Writing Workshop</h2>
          <p className="description">Post writing anonymously and receive constructive feedback from other writers.</p>
          <ul className="details">
            <li>• Anonymous</li>
            <li>• Temporary posts</li>
            <li>• Community-driven</li>
          </ul>
        </Link>

        <Link href="/community/prompt_submissions" className="community-card">
          <h2>Prompt Submissions</h2>
          <p className="description">Submit prompts, challenge ideas, or additions to the generator system.</p>
          <ul className="details">
            <li>• Simple prompts</li>
            <li>• Generator contributions</li>
            <li>• Manually reviewed</li>
          </ul>
        </Link>
      </div>
    </div>
  );
}