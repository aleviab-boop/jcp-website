import { lazy, Suspense, useEffect, useState } from "react";

const Editions2027 = lazy(() => import("./Editions2027"));

/** Also check SPA entries before requesting the protected edition bundle. */
export default function Editions2027Access() {
  const [access, setAccess] = useState<"checking" | "allowed" | "error">(
    "checking"
  );
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/editions/2027/access", {
      signal: controller.signal,
      cache: "no-store",
    })
      .then(response => {
        if (response.ok) setAccess("allowed");
        else if (response.status === 401)
          window.location.replace("/editions/2027");
        else setAccess("error");
      })
      .catch(() => {
        if (!controller.signal.aborted) setAccess("error");
      });
    return () => controller.abort();
  }, []);
  if (access === "allowed")
    return (
      <Suspense fallback={<p role="status">Opening the edition…</p>}>
        <Editions2027 />
      </Suspense>
    );
  return (
    <main
      style={{ padding: "15vh 8vw", minHeight: "100vh", background: "#f6f3ec" }}
    >
      <h1>JioCommerce Editions 2027</h1>
      <p role="status">
        {access === "error"
          ? "Preview access could not be checked."
          : "Checking preview access…"}
      </p>
      {access === "error" && <a href="/editions/2027">Try again</a>}
    </main>
  );
}
