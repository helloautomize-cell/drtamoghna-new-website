import RouteLink from "@/components/RouteLink";
import { ArrowRight, CalendarDays } from "lucide-react";

/**
 * The two-part Book button: teal icon block, deep slate label, single line.
 */
export default function BookButton({
  href = "/book/",
  label = "Book Appointment",
  ariaLabel,
}: {
  href?: string;
  label?: string;
  ariaLabel?: string;
}) {
  return (
    <RouteLink
      className="book"
      href={href}
      aria-label={ariaLabel ?? label}
      data-ga="appointment"
    >
      <span className="ic">
        <CalendarDays size={22} strokeWidth={1.8} aria-hidden />
      </span>
      <span className="lb">
        {label}
        <span className="bk-ar" aria-hidden="true">
          <ArrowRight size={16} strokeWidth={2.4} />
        </span>
      </span>
    </RouteLink>
  );
}
