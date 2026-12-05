import { signIn } from "@/auth";
import { MaterialIcon } from "@/components/material-icon";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import LinkBehavior from "@/components/link-behavior";
import { config } from "@/lib/config";

type LoginProps = { searchParams: Promise<{ error?: string }> };

export default async function Login({ searchParams }: LoginProps) {
  const { error } = await searchParams;

  async function signInWithGoogle() {
    "use server";
    await signIn("google", { redirectTo: "/admin/dashboard" });
  }

  return <main className="admin-login-page"><Paper elevation={0} className="admin-login-panel">
    <Button component={LinkBehavior} href="/" variant="text" startIcon={<MaterialIcon name="arrowBack"/>} className="back-link">Return to public website</Button>
    <span className="login-icon"><MaterialIcon name="security"/></span>
    <span className="eyebrow">Private workspace</span>
    <Typography component="h1" variant="h4">Administrator sign in</Typography>
    <Typography component="p" variant="body2">Sign in with the authorized Google account to continue to the Dhruv Finserve workspace.</Typography>
    {error && <p className="notice notice-warning" role="alert">{error === "AccessDenied" ? "That Google account is not on the administrator allowlist. Please use the authorized account." : "Google sign-in could not be completed. Please try again."}</p>}
    {config.authConfigured ? <form action={signInWithGoogle} className="auth-signin-form"><Button type="submit" variant="contained" color="primary" startIcon={<MaterialIcon name="security"/>}>Continue with Google</Button><p>Access is limited to the administrator email configured for this portal. There is no public sign-up.</p></form> : <Paper variant="outlined" className="admin-card login-setup-notice"><p>Admin authentication is not configured yet. Add the Auth.js secret, Google OAuth client credentials, and the allowed administrator email to the server environment.</p><p>See the README for setup instructions. No default administrator is provided.</p></Paper>}
  </Paper></main>;
}
