type AuthConfig = {
  password: string;
  sessionSecret: string;
  authVersion: string;
  isProduction: boolean;
};

function readRequired(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required auth env var: ${name}`);
  }

  return value;
}

export function getAuthConfig(): AuthConfig {
  return {
    password: readRequired("DOCS_SHARED_PASSWORD"),
    sessionSecret: readRequired("DOCS_SESSION_SECRET"),
    authVersion: readRequired("DOCS_AUTH_VERSION"),
    isProduction: process.env.NODE_ENV === "production",
  };
}
