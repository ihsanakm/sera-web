import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { brands } from "@/lib/catalog";
import s from "./BrandGrid.module.css";

export function BrandGrid() {
  return (
    <div className={s.grid}>
      {brands.map((b, i) => (
        <Link key={b.slug} href={`/brands/${b.slug}`} className={s.cell}>
          <span className={s.num}>(0{i + 1})</span>
          <span className={s.row}>
            <span className={s.name}>{b.name}</span>
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </span>
        </Link>
      ))}
    </div>
  );
}
