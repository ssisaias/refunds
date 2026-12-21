import * as DialogPrimivite from "@radix-ui/react-dialog";
import type React from "react";
import Card from "./card";
import cn from "classnames";
import Text from "./text";

export const Dialog = DialogPrimivite.Root;

export const DialogTrigger = DialogPrimivite.Trigger;

export const DialogClose = DialogPrimivite.Close;

export function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimivite.Overlay>) {
  return (
    <DialogPrimivite.Overlay
      className={cn(
        `
      fixed inset-0 z-50 bg-gray-100/80
      data-[state=open]:animate-in
      data-[state=open]:fade-in-0 
      data-[state=closed]:animate-out
      data-[state=closed]:fade-out-0
    `,
        className,
      )}
      {...props}
    />
  );
}

export function DialogContent({
  className,
  ref,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimivite.Content>) {
  return (
    <DialogPrimivite.Portal>
      <DialogOverlay />
      <DialogPrimivite.Content
        ref={ref}
        className={cn(
          `
        fixed left-[50%] top-[50%] w-[calc(100%-2rem)] max-w-[32rem] 
        z-[60] translate-x-[-50%] translate-y-[-50%]
        data-[state=open]:animate-in
        data-[state=open]:fade-in-0 
        data-[state=open]:slide-in-from-bottom-[48%]
        data-[state=closed]:animate-out
        data-[state=closed]:fade-out-0
        data-[state=closed]:slide-out-to-bottom-[48%]
        `,
          className,
        )}
        {...props}
      >
        <Card size="lg" variant="primary" className="rounded-2xl p-10">
          {children}
        </Card>
      </DialogPrimivite.Content>
    </DialogPrimivite.Portal>
  );
}

interface DialogHeaderProps extends React.ComponentProps<"div"> {
  description?: React.ReactNode;
}

export function DialogHeader({
  children,
  description,
  className,
  ...props
}: DialogHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-1 mb-6", className)} {...props}>
      <DialogPrimivite.Title>
        <Text as="h2" variant="heading-medium">
          {children}
        </Text>
      </DialogPrimivite.Title>
      {description && (
        <DialogPrimivite.Description>
          <Text variant="paragraph-medium" className="text-gray-200">
            {description}
          </Text>
        </DialogPrimivite.Description>
      )}
    </header>
  );
}

export function DialogBody({
  children,
  ...props
}: React.ComponentProps<"div">) {
  return <div {...props}>{children}</div>;
}

export function DialogFooter({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <footer
      className={cn("flex items-center justify-end gap-3 mt-6", className)}
      {...props}
    >
      {children}
    </footer>
  );
}
