"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
// import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  //   const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      console.log({
        title: "Please fill in all fields",
        variant: "destructive",
      });

      //   toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    console.log({
      title: "Message sent!",
      description: "We'll get back to you soon.",
    });

    // toast({
    //   title: "Message sent!",
    //   description: "We'll get back to you soon.",
    // });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-primary py-16 text-center text-primary-foreground">
        <h1 className="font-display text-4xl font-bold md:text-5xl">
          Contact Us
        </h1>
        <p className="mt-3 text-sm opacity-80 tracking-wide">
          We'd love to hear from you
        </p>
      </section>

      <section className="max-w-7xl mx-auto max-w-4xl py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Your name"
                maxLength={100}
                className="mt-1 rounded-none"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="you@example.com"
                maxLength={255}
                className="mt-1 rounded-none"
              />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                placeholder="How can we help?"
                maxLength={1000}
                rows={5}
                className="mt-1 rounded-none"
              />
            </div>
            <Button
              type="submit"
              className="w-full rounded-none py-5 text-sm uppercase tracking-widest"
            >
              Send Message
            </Button>
          </form>

          {/* Info */}
          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold mb-4">
                Reach Us Directly
              </h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+880 1632-963486</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>rasmbrand@gmail.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <a
                    href="https://wa.me/+8801632963486"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-muted/50 p-6">
              <h3 className="font-display text-lg font-semibold mb-2">
                Visit Our Store
              </h3>
              <p className="text-sm text-muted-foreground">
                123 Heritage Lane, Dhaka, Bangladesh
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Open: Sat–Thu, 10 AM – 8 PM
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
