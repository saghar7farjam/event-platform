"use client";

import { useState } from "react";

import { ArrowRight, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import styles from "./landing.module.css";

type EventSummary = {
  id: string;
  topic: string;
  title: string;
  city: string;
};

type EventSearchProps = {
  events: EventSummary[];

  labels: {
    placeholder: string;
    search: string;
    results: string;
    preview: string;
    empty: string;
    close: string;
  };
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replace(/[\s\u200c]+/g, "");
}

export function EventSearch({ events, labels }: EventSearchProps) {
  const [results, setResults] = useState<EventSummary[] | null>(null);

  const topics = Array.from(new Set(events.map((event) => event.topic)));

  function search(query: string) {
    const term = normalize(query);

    setResults(
      events.filter(({ title, city, topic }) =>
        [title, city, topic].some((field) => normalize(field).includes(term)),
      ),
    );
  }

  return (
    <>
      <form
        role="search"
        className={styles.search}
        onSubmit={(event) => {
          event.preventDefault();

          const data = new FormData(event.currentTarget);

          search(String(data.get("q") ?? ""));
        }}
      >
        <Search size={23} aria-hidden />

        <Input
          type="search"
          name="q"
          aria-label={labels.placeholder}
          placeholder={labels.placeholder}
        />

        <Button type="submit" size="icon" aria-label={labels.search}>
          <ArrowRight className="size-6 rtl:rotate-180" aria-hidden />
        </Button>
      </form>

      <div className={styles.topics}>
        {topics.map((topic) => (
          <Button
            key={topic}
            type="button"
            variant="outline"
            onClick={() =>
              setResults(events.filter((item) => item.topic === topic))
            }
          >
            {topic}
          </Button>
        ))}
      </div>

      <Dialog
        open={results !== null}
        onOpenChange={(open) => {
          if (!open) {
            setResults(null);
          }
        }}
      >
        <DialogContent className={styles.popup} showCloseButton={false}>
          <DialogClose className={styles.close} aria-label={labels.close}>
            <X size={18} aria-hidden />
          </DialogClose>

          <DialogTitle>{labels.results}</DialogTitle>

          <DialogDescription>{labels.preview}</DialogDescription>

          {results?.length ? (
            <ul className={styles.list}>
              {results.map((event) => (
                <li key={event.id}>
                  <strong>{event.title}</strong>

                  <span>
                    {event.topic} · {event.city}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{labels.empty}</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
