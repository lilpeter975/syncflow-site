"use client";

import { useState } from "react";
import Link from "next/link";
import { categories, listItems, type Category } from "./list-data";
import { ArrowIcon, CheckIcon } from "./icons";

type Filter = Category | "Tất cả";

const filters: Filter[] = ["Tất cả", ...categories];

export default function ShowcaseList() {
  const [active, setActive] = useState<Filter>("Tất cả");
  const visible = listItems.filter((item) => active === "Tất cả" || item.category === active);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Lọc theo lĩnh vực">
        {filters.map((f) => {
          const count = f === "Tất cả" ? listItems.length : listItems.filter((i) => i.category === f).length;
          const on = f === active;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                on
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-primary/40 hover:text-primary"
              }`}
            >
              {f}
              <span className={`ml-2 text-xs ${on ? "text-white/80" : "text-gray-400"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                {item.industry}
              </span>
              <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {item.location}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors">
              {item.title}
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed">{item.description}</p>
            <ul className="mt-5 space-y-2">
              {item.results.slice(0, 3).map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckIcon className="w-4 h-4 shrink-0 mt-0.5 text-green-500" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6 flex items-end justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {item.services.map((s) => (
                  <span key={s} className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
                Xem case
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
