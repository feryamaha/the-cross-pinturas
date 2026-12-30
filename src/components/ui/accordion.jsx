"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

const MotionItem = motion.create(AccordionPrimitive.Item);

function Accordion({ ...props }) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({ className, ...props }) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <AccordionPrimitive.Item
        data-slot="accordion-item"
        className={cn(className)}
        {...props}
      />
    );
  }
  return (
    <MotionItem
      data-slot="accordion-item"
      className={cn(className)}
      style={{ boxShadow: "0 0 0 rgba(20,25,38,0)" }}
      whileHover={{
        boxShadow: "0 14px 34px -18px rgba(20,25,38,0.28)",
        transition: { duration: 0.25 },
      }}
      {...props}
    />
  );
}

function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          " focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 @laptop:py-6 text-left text-sm @laptop:text-xl font-medium hover:text-primary transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          className="h-6 w-6 shrink-0 translate-y-0.5 transition-transform duration-300 hover:translate-y-2 text-primary"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm  @laptop:text-base"
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
