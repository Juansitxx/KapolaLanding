"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import galletaMordida from "@/public/images/galleta-mordida.png";
import { formatCOP } from "@/lib/site";
import { useCart } from "@/components/cart/cart-provider";
// El formulario del pedido es el componente mas pesado y no hace falta hasta que
// hay algo en el carrito: fuera del arranque para no retrasar el pintado del hero.
const OrderDialog = dynamic(() =>
  import("@/components/cart/order-dialog").then((mod) => mod.OrderDialog),
);

export function FloatingCart() {
  const { count, subtotal, addedTick } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {count > 0 && (
          <m.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="fixed inset-x-3 bottom-3 z-40 sm:inset-x-auto sm:right-6 sm:bottom-6"
          >
            <div className="flex items-center gap-3 rounded-full border border-blush-strong bg-white p-2 pl-3 shadow-pop sm:gap-5">
              {/* La galleta mordida de los personajes del manual: al agregar, pega
                  el mordisco (giro corto y asentamiento). Solo transform, para que
                  siga yendo por compositor y lo suprima reducedMotion="user". */}
              <m.span
                key={addedTick}
                initial={{ rotate: 0, scale: 1 }}
                animate={{ rotate: [0, -14, 9, -4, 0], scale: [1, 1.12, 0.96, 1.02, 1] }}
                transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                className="relative grid size-12 shrink-0 place-items-center rounded-full bg-blush-strong"
                aria-hidden="true"
              >
                <Image src={galletaMordida} alt="" sizes="32px" className="w-8" />
                <span className="absolute -top-1 -right-1 grid min-w-6 place-items-center rounded-full border-2 border-white bg-bubblegum-fill px-1 text-xs font-black text-white">
                  {count}
                </span>
              </m.span>

              <p className="min-w-0 flex-1 leading-tight" aria-live="polite">
                <span className="block text-sm font-bold text-ink-soft">
                  {count} {count === 1 ? "producto" : "productos"}
                </span>
                <span className="block text-lg font-black text-ink">{formatCOP(subtotal)}</span>
              </p>

              <button
                type="button"
                className="candy-btn h-12 shrink-0 px-5"
                onClick={() => setOpen(true)}
              >
                Finalizar pedido
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {(count > 0 || open) && <OrderDialog open={open} onOpenChange={setOpen} />}
    </>
  );
}
