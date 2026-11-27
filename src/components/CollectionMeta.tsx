"use client";

import { useState } from "react";
import { updateDb, useDb } from "@/lib/store";
import { toast } from "@/lib/toast";
import { Button } from "./ui/Button";
import { MetaBox } from "./ui/MetaBox";

/** SEO meta for a whole section */
export function CollectionMeta({ id, label }: { id: string; label: string }) {
  const saved = useDb().collMeta?.[id];
  const [meta, setMeta] = useState({ title: saved?.title ?? "", description: saved?.description ?? "" });

  return (
    <MetaBox heading={`SEO meta · ${label} (whole section)`} value={meta} onChange={setMeta}>
      <Button
        variant="primary"
        size="sm"
        onClick={() => {
          if (updateDb("seo", id, meta, (db) => void (db.collMeta = { ...db.collMeta, [id]: meta }))) toast("SEO saved");
        }}
      >
        Save SEO
      </Button>
    </MetaBox>
  );
}
