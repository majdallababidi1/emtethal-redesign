import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPinned } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-surface border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">{t("foot.brand")}</p>
            <p className="mt-3 text-xs text-muted-foreground max-w-xs">{t("foot.tag")}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold">{t("foot.links")}</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/contact" className="hover:text-foreground transition">
                  {t("foot.demo")}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-foreground transition">
                  {t("foot.pricing")}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">{t("foot.legal")}</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/privacy" className="hover:text-foreground transition">
                  {t("foot.privacy")}
                </Link>
              </li>
              <li>
                <span className="text-muted-foreground/70">{t("foot.terms")}</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold">{t("foot.contact")}</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <a href="tel:+966571404064" className="hover:text-foreground transition" dir="ltr">
                  +966 57 140 4064
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <a href="mailto:Info@emtethal.com" className="hover:text-foreground transition">
                  Info@emtethal.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPinned className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>{t("foot.addr")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
          <div>
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              {t("foot.compliant")}
            </div>
            <div className="flex items-center gap-6">
              <img
                src="https://framerusercontent.com/images/oA5ap7bopuPRwFlLLUaOQar62c.svg"
                alt="Compliance"
                className="h-8 opacity-70"
              />
              <img
                src="https://framerusercontent.com/images/qJSD7r8S0fJJYE5MUtH6uM08A.svg"
                alt="Compliance"
                className="h-8 opacity-70"
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{t("foot.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
