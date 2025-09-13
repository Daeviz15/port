"use client";

import { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import toast, { Toaster } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FaWhatsapp } from "react-icons/fa";
import { FaSquareXTwitter, FaXTwitter } from "react-icons/fa6";

import {
  Loader2,
  Send,
  Mail,
  User,
  MessageSquare,
  MapPin,
  Clock,
  Github,
  Twitter,
} from "lucide-react";
import RevealOnScroll from "../RevealOnScroll";

const SERVICE_ID = "service_8rcdqe7";
const TEMPLATE_ID = "template_b8o9w1r";
const USER_ID = "kyc5BKECXPS4jQK8a";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    emailjs.init(USER_ID);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        e.currentTarget
      );

      if (result.status === 200 || result.text === "OK") {
        toast.success(
          "Message sent successfully! I will get back to you shortly.",
          {
            duration: 4000,
            position: "top-right",
            style: {
              background: "hsl(var(--card))",
              color: "hsl(var(--card-foreground))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "12px",
              boxShadow: "0 10px 15px -3px rgba(5, 150, 105, 0.3)",
              borderLeftColor: "hsl(var(--primary))",
              borderLeftWidth: "4px",
            },
            iconTheme: {
              primary: "hsl(var(--primary))",
              secondary: "hsl(var(--primary-foreground))",
            },
          }
        );
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.", {
          duration: 4000,
          position: "top-right",
          style: {
            background: "hsl(var(--card))",
            color: "hsl(var(--card-foreground))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "12px",
            boxShadow: "0 10px 15px -3px rgba(239, 68, 68, 0.3)",
            borderLeftColor: "hsl(var(--destructive))",
            borderLeftWidth: "4px",
          },
          iconTheme: {
            primary: "hsl(var(--destructive))",
            secondary: "hsl(var(--destructive-foreground))",
          },
        });
      }
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error(
        "Oops! Something went wrong. Please check your connection and try again.",
        {
          duration: 4000,
          position: "top-right",
          style: {
            background: "hsl(var(--card))",
            color: "hsl(var(--card-foreground))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "12px",
            boxShadow: "0 10px 15px -3px rgba(239, 68, 68, 0.3)",
            borderLeftColor: "hsl(var(--destructive))",
            borderLeftWidth: "4px",
          },
          iconTheme: {
            primary: "hsl(var(--destructive))",
            secondary: "hsl(var(--destructive-foreground))",
          },
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-muted/30 flex justify-center items-center py-20 px-4 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div
          className="absolute bottom-1/4 right-1/6 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <div className="w-full max-w-6xl mx-auto relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Let's Work Together
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance">
              Have a project in mind? I'd love to hear about it. Let's create
              something amazing together.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <RevealOnScroll>
              <div className="bg-card border border-gray-800 rounded-2xl p-6 hover:bg-card/80 transition-all duration-300 professional-shadow hover-lift">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      Email
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Let's discuss your project
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:daeviz15felix@gmail.com"
                  className="text-primary hover:text-secondary transition-colors duration-300 font-medium"
                >
                  daeviz15felix@gmail.com
                </a>
              </div>
            </RevealOnScroll>

            <RevealOnScroll>
              <div className="bg-card border border-gray-800 rounded-2xl p-6 hover:bg-card/80 transition-all duration-300 professional-shadow hover-lift">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-secondary to-primary rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      Location
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Based in Nigeria
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Available for remote work worldwide
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll>
              <div className="bg-card border border-gray-800 rounded-2xl p-6 hover:bg-card/80 transition-all duration-300 professional-shadow hover-lift">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      Response Time
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Quick turnaround
                    </p>
                  </div>
                </div>
                <p className="text-muted-foreground">Usually within 24 hours</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll>
              <div className="bg-card border border-gray-800 rounded-2xl p-6 hover:bg-card/80 transition-all duration-300 professional-shadow hover-lift">
                <h3 className="font-semibold text-card-foreground mb-4">
                  Connect With Me
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/Daeviz15"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-gray-700 to-gray-900 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  >
                    <Github className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href=" https://wa.me/qr/U67NAP2EGR2XL1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-green-600 to-green-800 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  >
                    <FaWhatsapp className="" />
                  </a>
                  <a
                    href="https://x.com/IAMLegendI5/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  >
                 <FaXTwitter className="bg-black"/>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-2">
            <RevealOnScroll>
              <div className="bg-card border border-gray-800 rounded-2xl p-8 hover:bg-card/80 transition-all duration-300 professional-shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-card-foreground flex items-center gap-2">
                        <User size={16} className="text-primary" />
                        Full Name
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Enter your full name"
                        required
                        disabled={loading}
                        className="bg-input border-gray-800 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-ring h-12 rounded-xl transition-all duration-300"
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-card-foreground flex items-center gap-2">
                        <Mail size={16} className="text-primary" />
                        Email Address
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="your.email@example.com"
                        required
                        disabled={loading}
                        className="bg-input border-gray-800 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-ring h-12 rounded-xl transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground flex items-center gap-2">
                      <MessageSquare size={16} className="text-primary" />
                      Message
                    </label>
                    <Textarea
                      name="message"
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me about your project, ideas, or just say hello..."
                      required
                      disabled={loading}
                      className="bg-input border-gray-800 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-ring rounded-xl resize-none transition-all duration-300"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className={`w-full h-14 rounded-xl font-semibold text-base transition-all duration-300 ${
                      loading ||
                      !formData.name ||
                      !formData.email ||
                      !formData.message
                        ? "bg-muted text-muted-foreground cursor-not-allowed"
                        : "bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:scale-105 professional-shadow-lg"
                    }`}
                    disabled={
                      loading ||
                      !formData.name ||
                      !formData.email ||
                      !formData.message
                    }
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-8 pt-6 border-t border-gray-800">
                  <p className="text-center text-muted-foreground text-sm">
                    I typically respond within 24 hours. Looking forward to
                    hearing from you!
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      <Toaster />
    </section>
  );
};

export default Contact;
