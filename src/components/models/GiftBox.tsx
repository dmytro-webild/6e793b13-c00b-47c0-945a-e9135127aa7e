import { useEffect, useMemo } from "react";
import { buildGiftBoxModel } from "./giftBoxGeometry";

export default function GiftBox() {
  const built = useMemo(() => buildGiftBoxModel(), []);
  useEffect(() => () => built.dispose(), [built]);
  return <primitive object={built.root} />;
}
