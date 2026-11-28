import Link from "next/link";

export function Breadcrumb({ current }: { current: string }) {
  return <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>{current}</span></div>;
}
