import { useMutation } from "@tanstack/react-query";
import { api, type InsertContactInquiry } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useContactMutation() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertContactInquiry) => {
      const res = await fetch(api.contact.submit.path, {
        method: api.contact.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to submit inquiry");
      }

      return api.contact.submit.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent!",
        description: "We'll be in touch with your quote shortly.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
