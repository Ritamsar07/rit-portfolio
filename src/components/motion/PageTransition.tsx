import { ViewTransition } from "react";
import { MotionDirectives } from "./MotionDirectives";

/**
 * Page-level view transition: old page fades out, new page rises in.
 * Used in each page (not the layout: layouts persist, so enter/exit would
 * never fire there). Nav is anchored via `view-transition-name: site-header`.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>
        <MotionDirectives />
        {children}
      </div>
    </ViewTransition>
  );
}
