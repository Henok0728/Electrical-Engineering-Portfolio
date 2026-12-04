import React from 'react';
import { Cpu, Mail, Phone, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import { footerContent, siteMeta } from '../data/overview';

/**
 * Department Footer with contact info, campus location, quick nav,
 * and social links—all driven by src/data/overview.js.
 */
export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/80 pt-14 pb-10">
      <div className="trace-line absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Department Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-accent">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold text-text">
                {footerContent.departmentName}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {footerContent.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text">
              {footerContent.quickNavTitle}
            </h3>
            <ul className="mt-3 space-y-2">
              {siteMeta.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-muted transition hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text">
              {footerContent.contactTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href={`mailto:${footerContent.contact.email}`}
                  className="truncate hover:text-accent"
                >
                  {footerContent.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{footerContent.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{footerContent.contact.officeHours}</span>
              </li>
            </ul>
          </div>

          {/* Campus Location & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text">
              {footerContent.locationTitle}
            </h3>
            <div className="mt-3 flex items-start gap-2 text-sm text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" aria-hidden="true" />
              <div>
                <p className="font-medium text-text">{footerContent.location.building}</p>
                <p>{footerContent.location.campus}</p>
                <p>{footerContent.location.city}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {footerContent.socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  aria-label={item.label}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-xs text-muted transition hover:border-accent/50 hover:text-accent"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border/80 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>{footerContent.copyright}</p>
          <p className="font-mono">{footerContent.builtNote}</p>
        </div>
      </div>
    </footer>
  );
}
