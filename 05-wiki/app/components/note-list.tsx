import { Link } from "react-router";

import type { NoteEntry } from "../lib/content/types";

type NoteListProps = {
  notes: NoteEntry[];
  title: string;
};

export function NoteList({ notes, title }: NoteListProps) {
  return (
    <section className="note-list-section">
      <h2>{title}</h2>
      <ul className="note-list">
        {notes.map((note) => (
          <li key={note.routePath}>
            <Link to={note.routePath}>{note.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
