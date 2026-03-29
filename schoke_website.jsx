import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

// ===================== DATA =====================
const blades = [
  { name: "Yinhe T11+", price: 279 },
  { name: "Yinhe T11s", price: 259 },
  { name: "Yinhe T11", price: 229 },
  { name: "DHS Hurricane 301", price: 349 },
  { name: "DHS Hurricane 301X", price: 449 },
  { name: "Sanwei Fextra 5", price: 149 },
  { name: "Sanwei Fextra 7", price: 179 },
  { name: "Sanwei T500", price: 119 },
  { name: "Loki Kirin K1", price: 69 },
  { name: "Loki Kirin K2", price: 95 },
  { name: "Loki Kirin K3", price: 139 },
  { name: "Loki Kirin K7", price: 285 },
  { name: "Loki Kirin K1-T", price: 79 }
];

const rubbersFH = [
  { name: "Hurricane 3 Neo", price: 279 },
  { name: "Jupiter 3", price: 174 },
  { name: "Big Dipper Pro", price: 279 },
  { name: "Big Dipper", price: 189 },
  { name: "Gear Hyper", price: 174 },
  { name: "Target Pro 3", price: 199 },
  { name: "Arthur China", price: 269 },
  { name: "Rxton 1", price: 84 },
  { name: "Rxton 3", price: 119 }
];

const rubbersBH = [
  { name: "Mercury II", price: 69 },
  { name: "CJ8000", price: 79 },
  { name: "Super FX", price: 109 },
  { name: "T88 III", price: 79 },
  { name: "T88 Ultra Spin", price: 84 },
  { name: "Moon", price: 139 },
  { name: "Moon 12", price: 184 },
  { name: "Moon Speed", price: 174 },
  { name: "Neptune", price: 99 }
];

const cases = [
  { name: "CASE BASIC", price: 59 },
  { name: "CASE CORE", price: 99 },
  { name: "CASE PRO", price: 149 }
];

const accessories = [
  { name: "Overgrip", price: 29 },
  { name: "Side Tape", price: 19 }
];

const kits = [
  { name: "START CONTROL", price: 272 },
  { name: "ALLROUND PRO", price: 417 },
  { name: "SPIN MASTER", price: 677 },
  { name: "POWER DRIVE", price: 732 },
  { name: "ELITE PRO", price: 902 }
];

// ===================== COMPONENT =====================
export default function SchokeSite() {
  const [blade, setBlade] = useState(null);
  const [fh, setFh] = useState(null);
  const [bh, setBh] = useState(null);
  const [cart, setCart] = useState([]);

  const total = [blade, fh, bh].reduce((acc, item) => acc + (item?.price || 0), 0);

  const addToCart = () => {
    setCart([...cart, { blade, fh, bh, total }]);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center bg-[url('/racket-bg.jpg')] bg-cover">
        <motion.h1 initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} className="text-6xl font-bold">
          SCHOKE
        </motion.h1>
        <p className="mt-4 text-xl">Monte sua própria raquete</p>
        <Button className="mt-6">COMEÇAR</Button>
      </section>

      {/* BUILDER */}
      <section className="p-10">
        <h2 className="text-3xl mb-6">Monte sua Raquete</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {blades.map((b, i) => (
            <motion.div key={i} whileHover={{ scale: 1.1 }} onClick={() => setBlade(b)}>
              <Card className="bg-zinc-900 cursor-pointer">
                <CardContent className="p-4">
                  <h3>{b.name}</h3>
                  <p>R${b.price}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <h3 className="mt-10">Forehand</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {rubbersFH.map((r, i) => (
            <motion.div key={i} whileHover={{ scale: 1.1 }} onClick={() => setFh(r)}>
              <Card className="bg-zinc-900 cursor-pointer">
                <CardContent className="p-4">
                  <h3>{r.name}</h3>
                  <p>R${r.price}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <h3 className="mt-10">Backhand</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {rubbersBH.map((r, i) => (
            <motion.div key={i} whileHover={{ scale: 1.1 }} onClick={() => setBh(r)}>
              <Card className="bg-zinc-900 cursor-pointer">
                <CardContent className="p-4">
                  <h3>{r.name}</h3>
                  <p>R${r.price}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* VISUAL BUILD */}
        <div className="mt-10 flex flex-col items-center">
          <motion.div layout className="w-40 h-64 bg-zinc-800 rounded-xl flex items-center justify-center">
            <p>Raquete</p>
          </motion.div>
          <p className="mt-4">Total: R${total}</p>
          <Button onClick={addToCart} className="mt-4">
            <ShoppingCart /> Adicionar
          </Button>
        </div>
      </section>

      {/* CASES */}
      <section className="p-10">
        <h2 className="text-3xl mb-6">Cases</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <Card key={i} className="bg-zinc-900">
              <CardContent className="p-4">
                <h3>{c.name}</h3>
                <p>R${c.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ACCESSORIES */}
      <section className="p-10">
        <h2 className="text-3xl mb-6">Acessórios</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {accessories.map((a, i) => (
            <Card key={i} className="bg-zinc-900">
              <CardContent className="p-4">
                <h3>{a.name}</h3>
                <p>R${a.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* KITS */}
      <section className="p-10">
        <h2 className="text-3xl mb-6">Kits</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {kits.map((k, i) => (
            <Card key={i} className="bg-zinc-900">
              <CardContent className="p-4">
                <h3>{k.name}</h3>
                <p>R${k.price}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
