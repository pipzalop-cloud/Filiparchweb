import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container as="section" className="py-32">
      <div className="col-span-1 md:col-span-8 lg:col-span-12">
        <p className="text-meta text-stone">404</p>
        <h1 className="mt-4 text-h1 font-light text-black">
          Página não encontrada / Page not found
        </h1>
        <p className="mt-8">
          <Link href="/" className="text-body underline underline-offset-2 hover:text-navy">
            Voltar ao início / Back to home
          </Link>
        </p>
      </div>
    </Container>
  );
}
