import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
              404
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Page not found
            </h1>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
              This page does not exist or the link may be broken. You can go back
              home or browse our work.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink href="/">Go Home</ButtonLink>
              <ButtonLink href="/works" variant="secondary">
                View Works
              </ButtonLink>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
