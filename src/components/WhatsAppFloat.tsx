import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const WhatsAppFloat = () => {
  return (
    <motion.a
      href="https://wa.me/923282200919?text=Hello! I'd like to book an appointment at Fine Cuts."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-40 p-4 bg-whatsapp rounded-full shadow-lg shadow-whatsapp/30 hover:scale-110 transition-transform lg:hidden"
    >
      <MessageCircle className="w-6 h-6 text-white" />
    </motion.a>
  );
};
