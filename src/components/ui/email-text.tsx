/** An email address that may only wrap after the "@", never in the middle of a word. */
export function EmailText({ email }: { email: string }) {
  const [name, domain] = email.split("@");
  return (
    <>
      {name}@<wbr />
      {domain}
    </>
  );
}
