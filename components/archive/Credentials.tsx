"use client";
import { useVisitState } from "./useVisitState";
export function Credentials({
  heading,
  id,
  entries,
}: {
  heading: string;
  id: string;
  entries: string[][];
}) {
  const [show, setShow] = useVisitState(id, false);
  return (
    <section className="credentials">
      <div className="credentialHeader">
        <h2 id={id + "-heading"}>{heading}</h2>
        <button
          id={id + "-toggle"}
          aria-labelledby={id + "-heading " + id + "-toggle"}
          aria-expanded={show}
          aria-controls={id}
          onClick={() => setShow(!show)}
        >
          기관 {show ? "숨기기" : "보기"}
        </button>
      </div>
      <ul className={show ? "cvList withIssuers" : "cvList"} id={id}>
        {entries.map(([name, issuer, date, short]) => (
          <li key={name}>
            <span>
              {short ? (
                <>
                  <span className="long">{name}</span>
                  <span aria-hidden className="compact">
                    {short}
                  </span>
                </>
              ) : (
                name
              )}
            </span>
            <small>{issuer}</small>
            <time dateTime={date.replace(".", "-")}>{date}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}
