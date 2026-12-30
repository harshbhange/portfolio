import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { Button } from "./button";

function PasswordInput({ className, ...props }: React.ComponentProps<"input">) {
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  return (
    <div className="relative flex flex-row items-center">
      <InputPrimitive
        type={isVisible ? "text" : "password"}
        autoComplete="new-password"
        placeholder={isVisible ? "Abcdef@1234" : "**********"}
        data-slot="input"
        className={cn(
          "bg-input/50 file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 h-8 w-full min-w-0 rounded-2xl border border-transparent px-2.5 py-1 text-base transition-[color,box-shadow] duration-200 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 md:text-sm",
          className
        )}
        {...props}
      />
      <Button
        variant={"ghost"}
        className="absolute top-0 right-1 p-0 hover:bg-transparent"
        type="button"
        onClick={() => setIsVisible((pre) => !pre)}
      >
        {isVisible ? (
          <FaRegEyeSlash className="text-muted-foreground" size={15} />
        ) : (
          <FaRegEye className="text-foreground/50" size={15} />
        )}
      </Button>
    </div>
  );
}

export { PasswordInput };
