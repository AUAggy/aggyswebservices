import { Link } from "react-router-dom";

const linkClass = "text-foreground underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground";

const SiteFooter = () => (
  <footer className="py-8 border-t border-border">
    <div className="container-wide text-sm text-muted-foreground space-y-3">
      <p className="max-w-[68ch]">
        AWS in Plain English is a free educational site by{" "}
        <a href="https://miaggy.com" target="_blank" rel="noreferrer" className={linkClass}>miaggy.com</a>.
        It is not affiliated with or endorsed by Amazon Web Services.
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <a href="https://github.com/AUAggy/aggyswebservices/issues" target="_blank" rel="noreferrer" className={linkClass}>
          Report a mistake
        </a>
        <Link to="/terms/" className={linkClass}>Terms</Link>
        <Link to="/license/" className={linkClass}>Content license</Link>
      </p>
    </div>
  </footer>
);

export default SiteFooter;
