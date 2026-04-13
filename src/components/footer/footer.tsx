"use client";

import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language-context";

function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row sm:justify-between md:px-6">
      <p className="text-xs text-gray-500 dark:text-gray-400">
        © {year} {config.author}. {t.footer.rights}
      </p>
      <SocialMediaButtons />
      {footer.length > 0 && (
        <nav className="z-10 flex gap-4 sm:gap-6">
          {footer.map((link, index) => {
            const { title, href } = link;

            return (
              <Link
                className="text-xs underline-offset-4 hover:underline"
                href={href}
                key={`l_${index}`}
              >
                <Button variant={"link"}>{title}</Button>
              </Link>
            );
          })}
        </nav>
      )}
    </footer>
  );
}

export default Footer;
