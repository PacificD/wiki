import { Link } from "react-router";

export type MetadataLink = {
  label: string;
  to?: string;
};

type MetadataBarProps = {
  categories: MetadataLink[];
  date?: string;
  status?: string;
  subjects: MetadataLink[];
};

export function MetadataBar({ categories, date, status, subjects }: MetadataBarProps) {
  return (
    <div className="metadata-bar">
      {date ? <span>{date}</span> : null}
      {status ? <span>{status}</span> : null}
      {categories.map((category) => (
        category.to ? (
          <Link key={`${category.label}:${category.to}`} to={category.to}>
            {category.label}
          </Link>
        ) : (
          <span key={category.label}>{category.label}</span>
        )
      ))}
      {subjects.map((subject) => (
        subject.to ? (
          <Link key={`${subject.label}:${subject.to}`} to={subject.to}>
            {subject.label}
          </Link>
        ) : (
          <span key={subject.label}>{subject.label}</span>
        )
      ))}
    </div>
  );
}
