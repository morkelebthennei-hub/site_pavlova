import type { Metadata } from "next";
import { Suspense } from "react";

import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld";
import { InteriorStudio } from "@/components/interior/interior-studio";

export const metadata: Metadata = {
  title: "Картина у вас дома",
  description:
    "Интерактивная визуализация: выберите витражную картину ART.OHREY и посмотрите, как она будет смотреться в интерьере — гостиной, кабинете, спальне или прихожей.",
  alternates: {
    canonical: "/interior",
  },
};

export default function InteriorPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-24">
      <BreadcrumbJsonLd
        items={[
          { name: "Главная", path: "/" },
          { name: "Картина у вас дома", path: "/interior" },
        ]}
      />
      <h1 className="text-3xl font-semibold tracking-tight">
        Картина у вас дома
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Выберите работу и интерьер — и посмотрите, как витраж будет смотреться
        на стене. Понравившуюся комбинацию можно скачать картинкой.
      </p>
      <div className="mt-10">
        <Suspense>
          <InteriorStudio />
        </Suspense>
      </div>
    </section>
  );
}
