"use client";

import { createContext } from "react";

/** Scrolly から Step へ「今アクティブな番号」を伝えるための仕組み(内部用) */
export const ScrollyContext = createContext<{ active: number; layout: string }>({ active: -1, layout: "right" });

/** 各 Step に「自分が何番目か」を伝えるための仕組み(内部用) */
export const StepIndexContext = createContext<number>(-1);
