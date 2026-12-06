import { BagApp } from "@/components/bag/bag-app";
import { legacyDestinations } from "@/lib/dex-navigation";

const legacyHashes = JSON.stringify([...legacyDestinations.keys()]).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <style id="dex-legacy-prepaint" />
      <script dangerouslySetInnerHTML={{ __html: `if (${legacyHashes}.includes(location.hash.slice(1))) document.getElementById("dex-legacy-prepaint")?.sheet?.insertRule(".dex-intro-encounter { visibility: hidden }");` }} />
      <BagApp />
    </>
  );
}
