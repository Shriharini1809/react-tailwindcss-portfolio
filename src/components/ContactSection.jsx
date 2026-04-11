import { Mail, MapPin, Phone,Send } from "lucide-react";
import { FaBehance, FaInstagram, FaLinkedin } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { useToast } from "../hooks/use-toast";
import { useState } from "react";

export const ContactSection = () => {
  const {toast} = useToast();
  const [isSubmitting,setIsSubmitting]= useState(false);

 const handleSubmit = (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  emailjs.sendForm(
    "service_kc1ekul",    
    "template_m0g7gei",    
    e.target,
    "C6SZRu3Vh7jpb9QLj"       
  ).then(
    () => {
      toast({
        title: "Message Sent ✅",
        description: "Email successfully sent!",
      });
      setIsSubmitting(false);
      e.target.reset();
    },
    () => {
      toast({
        title: "Error ❌",
        description: "Failed to send email",
      });
      setIsSubmitting(false);
    }
  );
};
  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I'm always open to discussing new opportunites.
        </p>

        {/* ✅ GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* ✅ LEFT SIDE */}
          <div className="space-y-8">

            <h3 className="text-2xl font-semibold mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">

              {/* Email */}
              <div className="flex items-start space-x-4 text-left">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h4>Email</h4>
                  <a href="mailto:Shriharini1809@gmail.com"
                    className="text-muted-foreground hover:text-primary ">
                    shriharini663@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4 text-left">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919025240072"
                    className="text-muted-foreground hover:text-primary">
                    +91 9025240072
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4 text-left">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h4>Location</h4>
                  <p className="text-muted-foreground">
                    Tirunelveli
                  </p>
                </div>
              </div>

            </div>
            {/* Social */}
            <div className="pt-8">
              <h4 className="font-medium mb-4">Connect With Me</h4>

              <div className="flex space-x-4 justify-center">

                <a href="https://www.linkedin.com/in/shri-harini-144920309/" target="_blank" rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 hover:bg-blue-500/20 transition">
                  <FaLinkedin className="text-blue-600 text-lg" />
                </a>

                <a href="https://www.instagram.com/_designer_shri_/" target="_blank" rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 hover:bg-pink-500/20 transition">
                  <FaInstagram className="text-pink-500 text-lg" />
                </a>

                <a href="https://www.behance.net/shriharinidesigner" target="_blank" rel="noopener noreferrer"
                  className="p-3 rounded-full bg-primary/10 hover:bg-blue-400/20 transition">
                  <FaBehance className="text-blue-400 text-lg" />
                </a>

              </div>
            </div>

          </div>

          {/* ✅ RIGHT SIDE (FORM) */}
          <div className="bg-cards p-8 rounded-lg shadow-xs" >

            <h3 className="text-2xl font-semibold mb-6">
              Send a Message
            </h3>

            <form className="space-y-6" onSubmit={handleSubmit}>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your Name..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="example@gmail.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>

                <textarea
                  rows="4"
                  name="message"
                  className="w-full px-4 py-3 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="cosmic-button w-full flex items-center justify-center gap-2">
                  {isSubmitting ? "Sending...":"Send Message"}
                  <Send size = {16}/>
                
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};