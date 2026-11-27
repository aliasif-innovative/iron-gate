"use client";

import { useParams } from "next/navigation";
import { ServiceEditor } from "@/components/ServiceEditor";

export default function ServicePage() {
  const id = decodeURIComponent(useParams<{ id: string }>().id);
  return <ServiceEditor key={id} routeId={id} />;
}
