"use client";

import { useEffect, useRef, useId, type ReactNode } from "react";
import { useRouter } from "next/navigation";

type ModalProps = {
  title: string;
  closeHref: string;
  children: ReactNode;
};

export default function Modal({
  title,
  closeHref,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const router = useRouter();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const openedUrl = new URL(window.location.href);

    dialog.showModal();

    return () => {
      dialog.close();

      // Attend la mise à jour du DOM avant de restaurer le focus.
      requestAnimationFrame(() => {
        if (
          window.location.pathname !== openedUrl.pathname ||
          window.location.href === openedUrl.href ||
          document.querySelector("dialog[open]")
        ) {
          return;
        }

        // Recherche le lien ayant ouvert la modale.
        const trigger = Array.from(
          document.querySelectorAll<HTMLAnchorElement>("a[href]")
        ).find(
          (link) =>
            link.href === openedUrl.href &&
            link.getClientRects().length > 0
        );

        // Si le lien a disparu (suppression de tâche, par exemple),
        // le focus revient sur le contenu principal.
        const target =
          trigger ?? document.getElementById("main-content");

        target?.focus();
      });
    };
  }, []);

  function closeModal() {
    router.replace(closeHref, { scroll: false });
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        closeModal();
      }}
      className="fixed m-auto max-h-[90vh] w-11/12 max-w-lg
        overflow-y-auto rounded-xl bg-surface p-6
        text-ink shadow-xl backdrop:bg-black/40"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>

        <button
          type="button"
          onClick={closeModal}
          aria-label="Fermer la fenêtre"
          className="cursor-pointer rounded p-2 text-xl"
        >
          ×
        </button>
      </div>

      {children}
    </dialog>
  );
}