/**
 * Hidden spam-trap field for public forms (VAPT JCP-119). People never see or
 * tab to it; bots that fill in every input do, and the server then quietly
 * drops the submission. Read it with `spamTrapValue(event)`.
 */
export function SpamTrapField() {
  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}
    >
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function spamTrapValue(event: React.FormEvent): string | undefined {
  const form = event.currentTarget as HTMLFormElement;
  const value = new FormData(form).get("website");
  return typeof value === "string" && value ? value : undefined;
}
