"use client";

import { useState } from "react";
import Image from "next/image";
import type { SiteDictionary } from "@/content/site";
import { ArrowRightIcon, ServiceIcon } from "./Icons";

export function ServicesExplorer({ dict }: { dict: SiteDictionary }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = dict.services.items[activeIdx];

  const handleInquire = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("stem:select-service", { detail: { serviceTitle } })
    );
    const quoteEl = document.getElementById("quote");
    quoteEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="services-layout">
      <div className="services-list" role="tablist" aria-label={dict.services.title}>
        {dict.services.items.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`service-panel-${item.id}`}
              className={`service-card ${isActive ? "active" : ""}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="service-icon-box">
                <ServiceIcon id={item.id} />
              </span>
              <span>
                <span className="service-title-row">
                  <span className="service-num">{item.num}</span>
                  <span className="service-title">{item.title}</span>
                </span>
                <span className="service-desc">{item.description}</span>
              </span>
              <span className="service-arrow">
                <ArrowRightIcon size={18} />
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`service-panel-${active.id}`}
        role="tabpanel"
        className="services-preview reveal"
      >
        <div className="services-preview-media">
          {dict.services.items.map((item, idx) => (
            <Image
              key={item.id}
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 960px) 100vw, 45vw"
              className={`services-preview-img ${idx === activeIdx ? "is-visible" : ""}`}
              aria-hidden={idx !== activeIdx}
            />
          ))}
        </div>
        <div className="services-preview-body">
          <span className="services-preview-caption">
            {active.num} · {active.caption}
          </span>
          <h3 className="services-preview-heading">{active.title}</h3>
          <p className="services-preview-text">{active.description}</p>
          <div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleInquire(active.title)}
            >
              {dict.services.inquireCta} {active.title.toLowerCase()}
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
