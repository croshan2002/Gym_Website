"use client";

import { useMemo } from "react";
import type { ThreeElements } from "@react-three/fiber";
import * as E from "@/three/equipment";

export type EquipmentKind = "dumbbell" | "barbell" | "kettlebell" | "bag" | "glove";

/** Wraps the procedural three.js equipment builders as React components. */
export function Equipment({ kind, ...props }: { kind: EquipmentKind } & ThreeElements["group"]) {
  const object = useMemo(() => {
    const m = E.materials();
    switch (kind) {
      case "barbell":
        return E.barbell(m);
      case "kettlebell":
        return E.kettlebell(m);
      case "bag":
        return E.punchingBag(m);
      case "glove":
        return E.boxingGlove(m);
      default:
        return E.dumbbell(m);
    }
  }, [kind]);

  return (
    <group {...props}>
      <primitive object={object} />
    </group>
  );
}
