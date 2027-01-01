import { Link } from "react-router-dom";
import { getReviewDate, getServiceByName, getServicePath } from "@/lib/aws-data";
import type { AWSService } from "@/types/aws";

interface ServiceArticleProps {
  service: AWSService;
}

const sections = [
  { id: "plain-english", title: "In plain English" },
  { id: "how-it-works", title: "How it works" },
  { id: "gotchas", title: "Gotchas" },
  { id: "example", title: "Example" },
];

// Splits at "Gotcha #1:", "Gotcha #2:" and "Constraints:". Everything before the
// first marker is the explanation. No text is dropped: see the article test.
function splitDeepDive(content: string) {
  const [intro, ...notes] = content.split(/(?=\bGotcha #\d+:|\bConstraints:)/);
  return {
    intro: intro.trim(),
    notes: notes.map((note) => {
      const colon = note.indexOf(":");
      return { label: note.slice(0, colon), text: note.slice(colon + 1).trim() };
    }),
  };
}

function splitScenario(content: string) {
  const [story, result] = content.split(/\bResult:\s*/);
  return { story: story.trim(), result };
}

const linkClass = "underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground";

export function ServiceArticle({ service }: ServiceArticleProps) {
  const { intro, notes } = splitDeepDive(service.architectural_deep_dive);
  const { story, result } = splitScenario(service.scenario_example);
  const alternative = getServiceByName(service.choose_instead.service);

  return (
    <article className="max-w-[68ch] text-[1.0625rem] leading-relaxed">
      <nav aria-label="On this page" className="mb-10 text-sm">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass}>{title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="plain-english" className="mb-12">
        <h2 id="plain-english" className="article-heading">In plain English</h2>
        <p className="text-xl leading-relaxed">{service.feynman_definition}</p>
        {alternative && (
          <p className="mt-6">
            <strong>Choose{" "}
              <Link to={getServicePath(alternative)} className={linkClass}>{alternative.service_name}</Link>
              {" "}instead when</strong>{" "}
            {service.choose_instead.when}.
          </p>
        )}
      </section>

      <section aria-labelledby="how-it-works" className="mb-12">
        <h2 id="how-it-works" className="article-heading">How it works</h2>
        <p className="whitespace-pre-line">{intro}</p>
        {service.key_capabilities && (
          <>
            <h3 className="mt-8 mb-3 font-semibold">Key capabilities</h3>
            <ul className="list-disc pl-5 space-y-2 marker:text-muted-foreground">
              {service.key_capabilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </>
        )}
      </section>

      <section aria-labelledby="gotchas" className="mb-12 border-l-4 border-accent pl-5">
        <h2 id="gotchas" className="article-heading">Gotchas</h2>
        <div className="space-y-4">
          {notes.map(({ label, text }) => (
            <p key={label} className="whitespace-pre-line"><strong>{label}:</strong> {text}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="example" className="mb-12">
        <h2 id="example" className="article-heading">Example</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Illustrative scenario; figures are examples, not verified customer results.
        </p>
        <p className="whitespace-pre-line">{story}</p>
        {result && <p className="mt-4"><strong>Result:</strong> {result}</p>}
      </section>

      <footer className="border-t border-border pt-6 text-sm text-muted-foreground space-y-2">
        <p>
          <a
            href={service.aws_user_guide_documentation}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-base font-medium text-foreground ${linkClass}`}
          >
            Official AWS documentation
          </a>
        </p>
        <p>Facts last reviewed {getReviewDate()}. AWS changes often, so check the docs before you rely on a limit.</p>
      </footer>
    </article>
  );
}
