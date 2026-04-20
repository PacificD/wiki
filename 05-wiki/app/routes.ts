import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("login", "./routes/login.tsx"),
  route("logout", "./routes/logout.tsx"),
  index("./routes/home.tsx"),
  route("notes/*", "./routes/note.tsx"),
  route("taxonomies/:taxonomyType/*", "./routes/taxonomy.tsx"),
  route("*", "./routes/not-found.tsx"),
] satisfies RouteConfig;
