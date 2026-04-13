"use client";

import React from "react";
import Script from "next/script";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { useLanguage } from "@/contexts/language-context";

const ContactSection = () => {
  const { t } = useLanguage();
  return (
    <SectionWrapper
      id="contact"
      className="min-h-screen max-w-7xl mx-auto scroll-mt-20"
    >
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={
          <>
            {t.contact.sectionTitleA} <br />
            {t.contact.sectionTitleB}
          </>
        }
      />
      <Script
        src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.9.10/dist/dotlottie-wc.js"
        type="module"
      />
      <Card className="z-[9999] mx-4 mt-16 overflow-hidden rounded-[1.5rem] bg-white/60 backdrop-blur-sm dark:bg-black/70 md:mt-24">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(320px,0.92fr)]">
          <div className="min-w-0">
            <CardHeader>
              <CardTitle className="text-4xl">{t.contact.formTitle}</CardTitle>
              <CardDescription>
                {t.contact.descriptionPrefix}{" "}
                <a
                  target="_blank"
                  href={`mailto:${config.email}`}
                  className="text-foreground cursor-can-hover rounded-lg underline underline-offset-4"
                >
                  {config.email}
                </a>{" "}
                {t.contact.descriptionSuffix}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </div>

          <div className="relative min-h-[420px] md:min-h-[520px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(109,40,217,0.08),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.06),_transparent_28%)]" />
            <div className="relative flex h-full w-full items-center justify-center p-6 md:p-8">
              {React.createElement("dotlottie-wc", {
                src: "https://lottie.host/c5b45413-84a2-48bf-8872-8ee29dfda775/psuMACC1Ce.lottie",
                style: {
                  width: "100%",
                  maxWidth: "420px",
                  height: "420px",
                },
                autoplay: true,
                loop: true,
              } as Record<string, unknown>)}
            </div>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
};

export default ContactSection;
