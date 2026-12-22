import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#0B1B32] py-8 md:py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="font-heading font-bold text-3xl mb-4">
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              Naval Kishore
            </span>
          </div>
          <p className="text-white/60 text-sm md:text-base">
            © {new Date().getFullYear()} Naval Kishore | Crafting Intelligent and Delightful Products
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
